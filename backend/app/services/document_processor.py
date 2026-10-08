import os
import re
import shutil
from typing import Dict, Any, List, Optional
from PIL import Image
import PyPDF2

try:
    import cv2
    import numpy as np
    HAS_OPENCV = True
except ImportError:
    HAS_OPENCV = False

try:
    import pytesseract
    HAS_PYTESSERACT = True
except ImportError:
    HAS_PYTESSERACT = False

# Detect Tesseract executable location on Windows / Linux
TESSERACT_CMD = os.getenv("TESSERACT_CMD")
if not TESSERACT_CMD:
    possible_paths = [
        r"C:\Program Files\Tesseract-OCR\tesseract.exe",
        r"C:\Program Files (x86)\Tesseract-OCR\tesseract.exe",
        "/usr/bin/tesseract",
        "/usr/local/bin/tesseract"
    ]
    for p in possible_paths:
        if os.path.exists(p):
            TESSERACT_CMD = p
            break
if not TESSERACT_CMD:
    TESSERACT_CMD = shutil.which("tesseract")

if HAS_PYTESSERACT and TESSERACT_CMD:
    pytesseract.pytesseract.tesseract_cmd = TESSERACT_CMD

def is_tesseract_available() -> bool:
    """Check if Tesseract binary is executable on the server."""
    if not (HAS_PYTESSERACT and TESSERACT_CMD):
        return False
    try:
        return os.path.exists(TESSERACT_CMD) or shutil.which(TESSERACT_CMD) is not None
    except Exception:
        return False

def extract_raw_text_from_document(file_path: str) -> tuple[str, str, bool]:
    """
    Multi-tier OCR extraction:
    1. Try Tesseract on the raw original image first.
    2. Try mild grayscale image if needed.
    3. Try thresholding as fallback if needed.
    """
    ext = os.path.splitext(file_path)[1].lower()
    raw_text = ""

    if ext == ".pdf":
        try:
            with open(file_path, "rb") as f:
                reader = PyPDF2.PdfReader(f)
                for page in reader.pages:
                    text = page.extract_text()
                    if text:
                        raw_text += text + "\n"
            if raw_text.strip():
                return raw_text, "pdf_text_extractor", False
        except Exception:
            pass

    # For Image files (.jpg, .jpeg, .png)
    if is_tesseract_available():
        try:
            # Tier 1: Try original/raw uploaded image directly first (best quality for digital/clear photos)
            raw_text = pytesseract.image_to_string(Image.open(file_path), lang="eng")
            if raw_text and len(raw_text.strip()) > 15:
                return raw_text, "tesseract_ocr_raw", True

            # Tier 2: Mild grayscale conversion if raw scan returned short text
            if HAS_OPENCV:
                img = cv2.imread(file_path)
                if img is not None:
                    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
                    raw_text = pytesseract.image_to_string(gray, lang="eng")
                    if raw_text and len(raw_text.strip()) > 15:
                        return raw_text, "tesseract_ocr_gray", True
                    
                    # Tier 3: Thresholding fallback
                    thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY | cv2.THRESH_OTSU)[1]
                    raw_text = pytesseract.image_to_string(thresh, lang="eng")
                    if raw_text and len(raw_text.strip()) > 0:
                        return raw_text, "tesseract_ocr_thresh", True
        except Exception as e:
            print("Tesseract OCR runtime notice:", e)

    raw_text = f"Document Image File: {os.path.basename(file_path)}"
    return raw_text, "regex_structured_fallback", False

def process_document(file_path: str, doc_type: str = "auto") -> Dict[str, Any]:
    """
    Extracts structured fields from uploaded PDF or Image documents using flexible regex,
    OCR character confusion normalization, decimal loss recovery, and mathematical validation.
    """
    raw_text, engine_used, is_tesseract = extract_raw_text_from_document(file_path)
    
    extracted_fields: Dict[str, Any] = {}
    verification_required_fields: List[str] = []
    warnings: List[str] = []
    math_inconsistent = False

    # Common field extractions
    vehicle_number = extract_vehicle_number(raw_text)
    date_val = extract_date(raw_text)
    invoice_no = extract_invoice_number(raw_text)
    odometer = extract_flexible_float(raw_text, r"(?:Odometer|Km|Odo)\s*[:\-]?\s*([\d\.]+)")

    if doc_type == "maintenance" or "repair" in file_path.lower():
        service_center = extract_regex(raw_text, r"(?:Service Center|Workshop|Vendor|Garage)\s*[:\-]?\s*(.+)")
        repair_type = extract_regex(raw_text, r"(?:Repair Type|Service|Repair)\s*[:\-]?\s*(.+)")
        total_repair_cost = extract_flexible_float(raw_text, r"(?:Total Cost|Total Repair|Grand Total|Total Amount|Total)\s*[:\-]?\s*₹?\s*([\d\.]+)")
        parts_cost = extract_flexible_float(raw_text, r"(?:Parts Cost|Parts)\s*[:\-]?\s*₹?\s*([\d\.]+)")
        labor_cost = extract_flexible_float(raw_text, r"(?:Labor Cost|Labor|Labour)\s*[:\-]?\s*₹?\s*([\d\.]+)")
        line_items = extract_line_items(raw_text)

        if parts_cost is not None and labor_cost is not None and total_repair_cost is not None:
            if abs((parts_cost + labor_cost) - total_repair_cost) > 2.0:
                math_inconsistent = True
                warnings.append(f"Parts (₹{parts_cost}) + Labor (₹{labor_cost}) does not equal Total (₹{total_repair_cost}).")

        extracted_fields = {
            "vehicle_number": vehicle_number,
            "service_date": date_val,
            "service_center": service_center,
            "repair_type": repair_type,
            "invoice_number": invoice_no,
            "parts_cost": parts_cost,
            "labor_cost": labor_cost,
            "total_repair_cost": total_repair_cost,
            "odometer_reading": odometer,
            "line_items": line_items,
        }

        for field_key in ["service_center", "repair_type", "total_repair_cost", "service_date"]:
            if not extracted_fields.get(field_key):
                verification_required_fields.append(field_key)

    else: # Fuel or general fuel receipt
        liters_filled = extract_flexible_float(raw_text, r"(?:Liters?|Litres?|Qty|Volume|VOL)(?:\s*\([A-Za-z0-9\/]+\))?\s*[:\-]?\s*(?:₹|#|Rs\.?)?\s*([\d\.,]+)")
        price_per_liter = extract_flexible_float(raw_text, r"(?:Price/L(?:iter|itre|tr)?|Rate/L(?:iter|itre|tr)?|Pate/L(?:iter|itre|tr)?|Price|Rate|Pate)(?:\s*\([A-Za-z0-9\/#]+\))?\s*[:\-]?\s*(?:₹|#|Rs\.?)?\s*([\d\.,]+)")
        total_cost = extract_total_cost(raw_text)

        # Table row fallback if any financial field is missing from labeled regexes
        if liters_filled is None or price_per_liter is None or total_cost is None:
            table_match = re.search(r"(?:Diesel|Petrol|CNG|Fuel)\s+([\d\.,]+)\s+(?:[^\d\n]*\s*)?([\d\.,]+)\s+(?:[^\d\n]*\s*)?([\d\.,]+)", raw_text, re.IGNORECASE)
            if table_match:
                if liters_filled is None:
                    try:
                        liters_filled = float(table_match.group(1).replace(",", ""))
                    except ValueError:
                        pass
                if price_per_liter is None:
                    try:
                        p_val = float(table_match.group(2).replace(",", ""))
                        if p_val > 150 and total_cost and liters_filled:
                            calc = round(total_cost / liters_filled, 2)
                            if abs(calc - (p_val % 100)) < 2.0 or abs(calc - round(p_val - 200, 2)) < 2.0:
                                p_val = calc
                        price_per_liter = p_val
                    except ValueError:
                        pass
                if total_cost is None:
                    try:
                        total_cost = float(table_match.group(3).replace(",", ""))
                    except ValueError:
                        pass

        fuel_station = extract_fuel_station(raw_text)
        fuel_type = extract_regex(raw_text, r"(?:Fuel Type|Product|Fuel)\s*[:\-]?\s*(Diesel|Petrol|CNG)", default="Diesel")
        if fuel_type:
            fuel_type = fuel_type.title()

        # Decimal Loss Recovery & Math Reconciliation (e.g., 4236 -> 42.36 L, 408286 -> 4082.86 Total)
        if liters_filled is not None and liters_filled > 200:
            cand_liters = round(liters_filled / 100.0, 2)
            cand_total = round(total_cost / 100.0, 2) if (total_cost is not None and total_cost > 10000) else total_cost
            if price_per_liter and cand_total and abs(cand_liters * price_per_liter - cand_total) < 15.0:
                liters_filled = cand_liters
                total_cost = cand_total
            elif price_per_liter and abs(cand_liters * price_per_liter - (cand_total or 0)) < 15.0:
                liters_filled = cand_liters

        if total_cost is not None and total_cost > 10000 and liters_filled is not None and price_per_liter is not None:
            cand_total = round(total_cost / 100.0, 2)
            if abs(liters_filled * price_per_liter - cand_total) < 15.0:
                total_cost = cand_total

        # Reconciliation: Calculate missing field if 2 of 3 numeric values exist
        if liters_filled is None and total_cost is not None and price_per_liter is not None and price_per_liter > 0:
            liters_filled = round(total_cost / price_per_liter, 2)

        if total_cost is None and liters_filled is not None and price_per_liter is not None:
            total_cost = round(liters_filled * price_per_liter, 2)

        # Mathematical check: liters_filled * price_per_liter ≈ total_cost
        if liters_filled is not None and price_per_liter is not None and total_cost is not None:
            expected_total = round(liters_filled * price_per_liter, 2)
            if abs(expected_total - total_cost) > 2.0:
                math_inconsistent = True
                warnings.append(f"Calculated Total (₹{expected_total}) differs from Total on Bill (₹{total_cost}). Please verify.")

        extracted_fields = {
            "vehicle_number": vehicle_number,
            "fuel_date": date_val,
            "fuel_type": fuel_type,
            "liters_filled": liters_filled,
            "price_per_liter": price_per_liter,
            "total_cost": total_cost,
            "fuel_station": fuel_station,
            "invoice_number": invoice_no,
            "odometer_reading": odometer,
        }

        for field_key in ["liters_filled", "price_per_liter", "total_cost", "fuel_station"]:
            if not extracted_fields.get(field_key):
                verification_required_fields.append(field_key)

    if is_tesseract:
        status_message = "OCR text extracted via Tesseract. Please inspect and verify fields below."
    elif engine_used == "pdf_text_extractor":
        status_message = "PDF document text parsed successfully. Please review suggested fields below."
    else:
        status_message = "Tesseract OCR binary not detected on server. Fallback parser applied. Please verify fields manually."

    if verification_required_fields:
        status_message += f" ({len(verification_required_fields)} field(s) require manual verification)."

    return {
        "success": True,
        "ocr_engine": engine_used,
        "is_tesseract_used": is_tesseract,
        "raw_text": raw_text[:500],
        "extracted_fields": extracted_fields,
        "verification_required_fields": verification_required_fields,
        "math_inconsistent": math_inconsistent,
        "warnings": warnings,
        "message": status_message
    }

# Helper Extraction Functions
# Helper Extraction Functions
def extract_vehicle_number(text: str) -> Optional[str]:
    # Priority 1: Match line with mandatory vehicle keyword
    match_kw = re.search(r"(?:Vehicle|Reg|Veh|Truck|Car)\s*(?:No|#|Num|Na)?\s*[:\-]?\s*\b([A-Z]{2})[-\s]?([A-Z0-9]{2})[-\s]?([A-Z]{1,2})[-\s]?([A-Z0-9]{4})\b", text, re.IGNORECASE)
    if match_kw:
        state = match_kw.group(1).upper()
        dist = match_kw.group(2).upper().replace('O', '0').replace('I', '1').replace('Z', '2').replace('S', '5')
        series = match_kw.group(3).upper()
        num = match_kw.group(4).upper().replace('O', '0').replace('I', '1').replace('Z', '2').replace('S', '5').replace('A', '4').replace('B', '8')
        full_veh = f"{state}{dist}{series}{num}"
        if not any(bad in full_veh for bad in ["IMAGE", "FILE", "RECEIPT", "REPAIR", "DOC"]):
            return full_veh

    # Priority 2: Match known Indian state codes strictly
    state_pattern = r"\b(TS|TN|KA|MH|DL|AP|KL|GJ|RJ|MP|UP|HR|PB|WB|BR|CG|GA|HP|JK|JH|OR|TR|PY|CH|OD)[-\s]?([A-Z0-9]{2})[-\s]?([A-Z]{1,2})[-\s]?([A-Z0-9]{4})\b"
    match_st = re.search(state_pattern, text, re.IGNORECASE)
    if match_st:
        state = match_st.group(1).upper()
        dist = match_st.group(2).upper().replace('O', '0').replace('I', '1').replace('Z', '2').replace('S', '5')
        series = match_st.group(3).upper()
        num = match_st.group(4).upper().replace('O', '0').replace('I', '1').replace('Z', '2').replace('S', '5').replace('A', '4').replace('B', '8')
        return f"{state}{dist}{series}{num}"
    return None

def extract_date(text: str) -> Optional[str]:
    # Priority 1: Explicit Date Label
    label_match = re.search(r"(?:DATE|Date|dt|DT)\s*[:\-]?\s*(\d{1,4}[/\-\.]\d{1,2}[/\-\.]\d{1,4})", text, re.IGNORECASE)
    if label_match:
        raw_d = label_match.group(1).replace("/", "-").replace(".", "-")
        parts = raw_d.split("-")
        if len(parts) == 3:
            try:
                p0, p1, p2 = int(parts[0]), int(parts[1]), int(parts[2])
                if len(parts[0]) == 4 and 2020 <= p0 <= 2030 and 1 <= p1 <= 12 and 1 <= p2 <= 31:
                    return f"{p0:04d}-{p1:02d}-{p2:02d}"
                elif len(parts[2]) == 4 and 2020 <= p2 <= 2030 and 1 <= p1 <= 12 and 1 <= p0 <= 31:
                    return f"{p2:04d}-{p1:02d}-{p0:02d}"
                elif len(parts[2]) == 2 and 20 <= p2 <= 30 and 1 <= p1 <= 12 and 1 <= p0 <= 31:
                    return f"20{p2:02d}-{p1:02d}-{p0:02d}"
            except ValueError:
                pass

    # Priority 2: Matches with explicit date separators (- or / or .)
    matches = re.findall(r"\b(\d{4}[/\-\.]\d{1,2}[/\-\.]\d{1,2}|\d{1,2}[/\-\.]\d{1,2}[/\-\.]\d{2,4})\b", text)
    for m in matches:
        raw_d = m.replace("/", "-").replace(".", "-")
        parts = raw_d.split("-")
        if len(parts) == 3:
            try:
                p0, p1, p2 = int(parts[0]), int(parts[1]), int(parts[2])
                if len(parts[0]) == 4 and 2020 <= p0 <= 2030 and 1 <= p1 <= 12 and 1 <= p2 <= 31:
                    return f"{p0:04d}-{p1:02d}-{p2:02d}"
                elif len(parts[2]) == 4 and 2020 <= p2 <= 2030 and 1 <= p1 <= 12 and 1 <= p0 <= 31:
                    return f"{p2:04d}-{p1:02d}-{p0:02d}"
                elif len(parts[2]) == 2 and 20 <= p2 <= 30 and 1 <= p1 <= 12 and 1 <= p0 <= 31:
                    return f"20{p2:02d}-{p1:02d}-{p0:02d}"
            except ValueError:
                pass
    return None

def extract_fuel_station(text: str) -> Optional[str]:
    lines = [line.strip() for line in text.split("\n") if line.strip()]
    brands = ["INDIANOIL", "BHARAT PETROLEUM", "BPCL", "HINDUSTAN PETROLEUM", "HPCL", "SHELL", "JIO-BP"]
    
    for line in lines[:6]:
        upper_line = line.upper()
        if any(b in upper_line for b in brands):
            if upper_line in ["INDIANOIL", "INDIANOIL PETROL PUMP", "BHARAT PETROLEUM", "BPCL", "HPCL", "SHELL"]:
                idx = lines.index(line)
                if idx + 1 < len(lines):
                    next_line = lines[idx + 1]
                    if "STATION" in next_line.upper() or "PUMP" in next_line.upper() or "FUEL" in next_line.upper():
                        return next_line
            return line
        if "FUEL STATION" in upper_line or "PETROL PUMP" in upper_line:
            return line

    match = re.search(r"(?:Fuel Station|Station|Vendor|Pump)\s*[:\-]?\s*([^\n]+)", text, re.IGNORECASE)
    if match:
        val = match.group(1).strip()
        if not any(bad in val.upper() for bad in ["HYDERABAD", "5000", "TEL:", "GSTIN:"]):
            return val
    return None

def extract_invoice_number(text: str) -> Optional[str]:
    # Priority 1: Explicit INVOICE NO / INV NO
    match_inv = re.search(r"(?:Invoice\s*No|Invoice\s*#|Invoice|Inv\s*No|Inv)\s*[:\-]?\s*([\w\-]+)", text, re.IGNORECASE)
    if match_inv:
        return match_inv.group(1)
    # Priority 2: RECEIPT NO fallback
    match_rec = re.search(r"(?:Receipt\s*No|Receipt\s*#|Receipt|Bill\s*No|Bill)\s*[:\-]?\s*([\w\-]+)", text, re.IGNORECASE)
    if match_rec:
        return match_rec.group(1)
    return None

def extract_total_cost(text: str) -> Optional[float]:
    lines = text.split("\n")
    for line in lines:
        upper = line.upper()
        if any(bad in upper for bad in ["PUMP", "NOZZLE", "SHIFT", "DENSITY"]) and not any(ok in upper for ok in ["NET AMT", "NET AMOUNT", "TOTAL AMOUNT", "TOTAL AMT", "AMOUNT"]):
            continue
        match = re.search(r"(?:Grand\s*Total|Total\s*Amount|Total\s*Cost|Total\s*Amt|Net\s*Amount|Net\s*Amt|Amount|Amt)\s*[:\-]?\s*(?:₹|#|Rs\.?|\(2\)|\(RS\)|\(?₹\)?|\(?Rs\)?)*\s*([\d\.,]+)", line, re.IGNORECASE)
        if match:
            raw_str = match.group(1).rstrip(",.").strip()
            clean_val = re.sub(r"[^\d\.]", "", raw_str.replace(",", ""))
            if clean_val:
                try:
                    val = float(clean_val)
                    if val > 0:
                        return val
                except ValueError:
                    pass
    return None

def extract_regex(text: str, pattern: str, default: Optional[str] = None) -> Optional[str]:
    match = re.search(pattern, text, re.IGNORECASE)
    return match.group(1).strip() if match else default

def extract_flexible_float(text: str, pattern: str) -> Optional[float]:
    match = re.search(pattern, text, re.IGNORECASE)
    if match:
        raw_val = match.group(1).strip().rstrip(",.")
        clean_val = re.sub(r"[^\d\.]", "", raw_val.replace(",", ""))
        if clean_val:
            try:
                return float(clean_val)
            except ValueError:
                return None
    return None

def extract_line_items(text: str) -> List[Dict[str, Any]]:
    items = []
    lines = text.split("\n")
    for line in lines:
        match = re.search(r"^\s*([\w\s\-]+?)\s+(\d+)\s+₹?\s*([\d\.]+)\s+₹?\s*([\d\.]+)", line)
        if match:
            items.append({
                "name": match.group(1).strip(),
                "quantity": int(match.group(2)),
                "unit_price": float(match.group(3)),
                "total": float(match.group(4))
            })
    return items
