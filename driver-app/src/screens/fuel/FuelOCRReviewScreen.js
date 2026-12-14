import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator, Image } from 'react-native';
import Header from '../../components/Header';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { colors } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n';
import { driverApi } from '../../services/api';

export default function FuelOCRReviewScreen({ routeData, onBack, onSuccess }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const ocr = routeData?.ocr_extracted || {};
  const isDemoDoc = routeData?.is_demo_doc || false;

  const [vehicleNo, setVehicleNo] = useState(ocr.vehicle_number || user?.assigned_vehicle_id || (isDemoDoc ? 'TRK-102' : ''));
  const [liters, setLiters] = useState(ocr.liters_filled !== null && ocr.liters_filled !== undefined ? String(ocr.liters_filled) : (isDemoDoc ? '100' : ''));
  const [pricePerLiter, setPricePerLiter] = useState(ocr.price_per_liter !== null && ocr.price_per_liter !== undefined ? String(ocr.price_per_liter) : (isDemoDoc ? '94.50' : ''));
  const [totalCost, setTotalCost] = useState(ocr.total_cost !== null && ocr.total_cost !== undefined ? String(ocr.total_cost) : (isDemoDoc ? '9450.00' : ''));
  const [station, setStation] = useState(ocr.fuel_station || (isDemoDoc ? 'IndianOil Express Highway' : ''));
  const [fuelDate, setFuelDate] = useState(ocr.fuel_date || (isDemoDoc ? new Date().toISOString().split('T')[0] : ''));
  const [odometer, setOdometer] = useState(ocr.odometer_reading !== null && ocr.odometer_reading !== undefined ? String(ocr.odometer_reading) : (isDemoDoc ? '45000' : ''));
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'success' | 'error'
  const [submitMessage, setSubmitMessage] = useState('');

  const missingFields = [];
  if (!fuelDate) missingFields.push('Fuel Date');
  if (!station) missingFields.push('Fuel Station');
  if (!liters) missingFields.push('Liters Filled');
  if (!pricePerLiter) missingFields.push('Price / Liter');
  if (!totalCost) missingFields.push('Total Cost');

  // Recalculate total cost automatically if liters or price per liter changes
  const handleLitersChange = (val) => {
    setLiters(val);
    const l = parseFloat(val) || 0;
    const p = parseFloat(pricePerLiter) || 0;
    if (l > 0 && p > 0) {
      setTotalCost((l * p).toFixed(2));
    }
  };

  const handlePriceChange = (val) => {
    setPricePerLiter(val);
    const l = parseFloat(liters) || 0;
    const p = parseFloat(val) || 0;
    if (l > 0 && p > 0) {
      setTotalCost((l * p).toFixed(2));
    }
  };

  const handleSubmit = async () => {
    const l = parseFloat(liters);
    const p = parseFloat(pricePerLiter);
    const t = parseFloat(totalCost);

    if (!l || l <= 0) {
      Alert.alert('Invalid Input', 'Please enter valid liters filled.');
      return;
    }
    if (!p || p <= 0) {
      Alert.alert('Invalid Input', 'Please enter valid price per liter.');
      return;
    }

    setSubmitting(true);
    setSubmitStatus(null);
    setSubmitMessage('');

    try {
      const payload = {
        fuel_date: fuelDate,
        liters_filled: l,
        price_per_liter: p,
        total_cost: t || (l * p),
        fuel_station: station,
        odometer_reading: parseInt(odometer) || 0,
        receipt_url: routeData?.file_url || null,
        is_ocr_confirmed: true,
        notes: notes,
      };

      const driverId = user?.id || 2;
      const result = await driverApi.submitDriverFuel(payload, driverId);
      setSubmitting(false);

      setSubmitStatus('success');
      setSubmitMessage('Submitted successfully');

      setTimeout(() => {
        if (result?.manager_review_status === 'REQUIRES_REVIEW') {
          Alert.alert(
            'Submission Received with Flag',
            'Possible duplicate entry detected. Your fuel log has been submitted and marked as "Requires Review" for the manager.',
            [{ text: 'OK', onPress: () => onSuccess() }]
          );
        } else {
          Alert.alert(
            'Submitted successfully',
            'Your fuel fill-up receipt has been confirmed and logged in the database.',
            [{ text: 'OK', onPress: () => onSuccess() }]
          );
        }
      }, 600);
    } catch (err) {
      setSubmitting(false);
      setSubmitStatus('error');
      setSubmitMessage('Submission failed. Please try again.');
    }
  };


  return (
    <View style={styles.container}>
      <Header 
        title="Review OCR Data" 
        subtitle="Verify AI-extracted fuel receipt details before final submission" 
        showBack={true}
        onBack={onBack}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          <View style={styles.statusBanner}>
            <View>
              <Text style={styles.bannerTitle}>🔍 OCR Status: DRIVER_REVIEW</Text>
              <Text style={styles.bannerSub}>Inspect and edit fields extracted from your receipt.</Text>
            </View>
            <Badge status="DRIVER_REVIEW" />
          </View>

          {routeData?.file_url && (
            <View style={styles.receiptPreview}>
              <Image 
                source={{ uri: routeData.file_url }} 
                style={styles.receiptImage} 
                resizeMode="cover" 
              />
              <Text style={styles.receiptFileName}>{routeData.file_name || 'Receipt Document'}</Text>
            </View>
          )}



          {routeData?.ocr_meta?.warnings?.length > 0 && (
            <View style={styles.warningBox}>
              <Text style={styles.warningTitle}>⚠️ Mathematical Notice:</Text>
              {routeData.ocr_meta.warnings.map((w, idx) => (
                <Text key={idx} style={styles.warningText}>• {w}</Text>
              ))}
            </View>
          )}

          <View style={styles.formGroup}>
            <Text style={styles.label}>Vehicle ID / Number</Text>
            <TextInput 
              style={[styles.input, !vehicleNo && styles.inputMissing]} 
              value={vehicleNo} 
              onChangeText={setVehicleNo}
              placeholder="e.g. TS07EF4589"
            />
          </View>

          <View style={styles.formRow}>
            <View style={[styles.formGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>{t('fuelDate')} (YYYY-MM-DD)*</Text>
              <TextInput 
                style={[styles.input, !fuelDate && styles.inputMissing]} 
                value={fuelDate} 
                onChangeText={setFuelDate} 
                placeholder="e.g. 2026-10-01" 
              />
            </View>

            <View style={[styles.formGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>{t('odometer')} (km)</Text>
              <TextInput 
                style={styles.input} 
                value={odometer} 
                onChangeText={setOdometer} 
                keyboardType="numeric" 
                placeholder="Optional" 
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('fuelStation')}*</Text>
            <TextInput 
              style={[styles.input, !station && styles.inputMissing]} 
              value={station} 
              onChangeText={setStation} 
              placeholder="e.g. IndianOil Ramnagar" 
            />
          </View>

          <View style={styles.formRow}>
            <View style={[styles.formGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>{t('litersFilled')} (L)*</Text>
              <TextInput 
                style={[styles.input, !liters && styles.inputMissing]} 
                value={liters} 
                onChangeText={handleLitersChange} 
                keyboardType="decimal-pad" 
                placeholder="e.g. 42.36" 
              />
            </View>

            <View style={[styles.formGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>{t('pricePerLiter')} (₹)*</Text>
              <TextInput 
                style={[styles.input, !pricePerLiter && styles.inputMissing]} 
                value={pricePerLiter} 
                onChangeText={handlePriceChange} 
                keyboardType="decimal-pad" 
                placeholder="e.g. 96.45" 
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('totalCost')} (₹)*</Text>
            <TextInput 
              style={[styles.input, styles.totalInput, !totalCost && styles.inputMissing]} 
              value={totalCost} 
              onChangeText={setTotalCost} 
              keyboardType="decimal-pad" 
              placeholder="e.g. 4082.86" 
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Driver Notes / Comments (Optional)</Text>
            <TextInput 
              style={[styles.input, styles.textArea]} 
              value={notes} 
              onChangeText={setNotes} 
              multiline 
              numberOfLines={3} 
              placeholder="Add any extra notes regarding this fill-up..." 
            />
          </View>

          <Button
            title={submitting ? t('processing') : `✅ ${t('confirmSubmit')}`}
            onPress={handleSubmit}
            disabled={submitting}
            style={styles.confirmBtn}
          />
          {submitting && <ActivityIndicator color={colors.primary} style={{ marginTop: 10 }} />}

          {submitStatus === 'success' && (
            <View style={styles.successBanner}>
              <Text style={styles.successBannerText}>✓ {submitMessage}</Text>
            </View>
          )}

          {submitStatus === 'error' && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>⚠️ {submitMessage}</Text>
            </View>
          )}
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    padding: 16,
  },
  statusBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    marginBottom: 16,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  bannerSub: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  receiptPreview: {
    marginBottom: 16,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  receiptImage: {
    width: '100%',
    height: 150,
    borderRadius: 6,
    marginBottom: 6,
  },
  receiptFileName: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '600',
  },
  formGroup: {
    marginBottom: 14,
  },
  formRow: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.textPrimary,
  },
  disabledInput: {
    backgroundColor: '#E2E8F0',
    color: colors.textMuted,
  },
  inputMissing: {
    borderColor: '#F59E0B',
    borderWidth: 1.5,
    backgroundColor: '#FFFBEB',
  },
  totalInput: {
    fontWeight: '800',
    color: colors.primary,
    fontSize: 16,
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  textArea: {
    height: 70,
    textAlignVertical: 'top',
  },
  confirmBtn: {
    backgroundColor: colors.teal,
    marginTop: 10,
  },
  successBanner: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    alignItems: 'center',
  },
  successBannerText: {
    color: '#065F46',
    fontWeight: '800',
    fontSize: 14,
  },
  errorBanner: {
    backgroundColor: '#FEF2F2',
    borderColor: '#EF4444',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    alignItems: 'center',
  },
  errorBannerText: {
    color: '#991B1B',
    fontWeight: '700',
    fontSize: 13,
  },
  warningBox: {
    backgroundColor: '#FFFBEB',
    borderColor: '#F59E0B',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 14,
  },
  warningTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#D97706',
    marginBottom: 4,
  },
  warningText: {
    fontSize: 12,
    color: '#B45309',
    lineHeight: 18,
  },
});
