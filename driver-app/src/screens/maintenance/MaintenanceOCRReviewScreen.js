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

export default function MaintenanceOCRReviewScreen({ routeData, onBack, onSuccess }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const ocr = routeData?.ocr_extracted || {};

  const [vehicleNo, setVehicleNo] = useState(ocr.vehicle_number || user?.assigned_vehicle_id || 'TRK-101');
  const [repairType, setRepairType] = useState(ocr.repair_type || '');
  const [serviceCenter, setServiceCenter] = useState(ocr.service_center || '');
  const [serviceDate, setServiceDate] = useState(ocr.service_date || '');
  const [partsCost, setPartsCost] = useState(ocr.parts_cost !== null && ocr.parts_cost !== undefined ? String(ocr.parts_cost) : '');
  const [laborCost, setLaborCost] = useState(ocr.labor_cost !== null && ocr.labor_cost !== undefined ? String(ocr.labor_cost) : '');
  const [totalCost, setTotalCost] = useState(ocr.total_repair_cost !== null && ocr.total_repair_cost !== undefined ? String(ocr.total_repair_cost) : '');
  const [odometer, setOdometer] = useState(ocr.odometer_reading !== null && ocr.odometer_reading !== undefined ? String(ocr.odometer_reading) : '');
  const [notes, setNotes] = useState(ocr.notes || '');
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // null | 'success' | 'error'
  const [submitMessage, setSubmitMessage] = useState('');

  const missingFields = [];
  if (!serviceDate) missingFields.push('Service Date');
  if (!serviceCenter) missingFields.push('Service Center');
  if (!repairType) missingFields.push('Repair Category');
  if (!totalCost) missingFields.push('Total Repair Cost');

  const handlePartsChange = (val) => {
    setPartsCost(val);
    const p = parseFloat(val) || 0;
    const l = parseFloat(laborCost) || 0;
    setTotalCost((p + l).toFixed(2));
  };

  const handleLaborChange = (val) => {
    setLaborCost(val);
    const p = parseFloat(partsCost) || 0;
    const l = parseFloat(val) || 0;
    setTotalCost((p + l).toFixed(2));
  };

  const handleSubmit = async () => {
    const pc = parseFloat(partsCost) || 0;
    const lc = parseFloat(laborCost) || 0;
    const tc = parseFloat(totalCost) || (pc + lc);

    if (tc <= 0) {
      Alert.alert('Invalid Total Cost', 'Please enter a valid repair cost.');
      return;
    }

    setSubmitting(true);
    setSubmitStatus(null);
    setSubmitMessage('');

    try {
      const payload = {
        service_date: serviceDate,
        repair_type: repairType,
        service_center: serviceCenter,
        parts_cost: pc,
        labor_cost: lc,
        total_repair_cost: tc,
        receipt_url: routeData?.file_url || null,
        is_ocr_confirmed: true,
        notes: notes,
      };

      const driverId = user?.id || 2;
      const result = await driverApi.submitDriverRepair(payload, driverId);
      setSubmitting(false);

      setSubmitStatus('success');
      setSubmitMessage('Submitted successfully');

      setTimeout(() => {
        if (result?.manager_review_status === 'REQUIRES_REVIEW') {
          Alert.alert(
            'Maintenance Record Flagged',
            'Possible duplicate repair record detected. Submission recorded and flagged for manager review.',
            [{ text: 'OK', onPress: () => onSuccess() }]
          );
        } else {
          Alert.alert(
            'Submitted successfully',
            'Your repair service bill has been confirmed and logged in the database.',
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
        title="Review Repair Bill" 
        subtitle="Verify AI-extracted repair invoice details before final submission" 
        showBack={true}
        onBack={onBack}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          <View style={styles.statusBanner}>
            <View>
              <Text style={styles.bannerTitle}>🔍 OCR Status: DRIVER_REVIEW</Text>
              <Text style={styles.bannerSub}>Review service center, parts cost, and labor costs.</Text>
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
              <Text style={styles.receiptFileName}>{routeData.file_name || 'Repair Invoice'}</Text>
            </View>
          )}

          {missingFields.length > 0 && (
            <View style={styles.warningBox}>
              <Text style={styles.warningTitle}>⚠️ Details Verification Required:</Text>
              <Text style={styles.warningText}>
                Some repair invoice details could not be extracted automatically. Please verify the highlighted fields below before submitting.
              </Text>
            </View>
          )}

          {routeData?.ocr_meta?.warnings?.length > 0 && (
            <View style={styles.warningBox}>
              <Text style={styles.warningTitle}>⚠️ Verification Needed:</Text>
              {routeData.ocr_meta.warnings.map((w, idx) => (
                <Text key={idx} style={styles.warningText}>• {w}</Text>
              ))}
            </View>
          )}

          {ocr.line_items && ocr.line_items.length > 0 && (
            <View style={styles.lineItemsBox}>
              <Text style={styles.lineItemsTitle}>📦 Extracted Itemized Parts & Labor:</Text>
              {ocr.line_items.map((item, idx) => (
                <View key={idx} style={styles.lineItemRow}>
                  <Text style={styles.lineItemName}>{item.name}</Text>
                  <Text style={styles.lineItemVal}>{item.quantity} x ₹{item.unit_price} = ₹{item.total}</Text>
                </View>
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
              <Text style={styles.label}>{t('repairType')}*</Text>
              <TextInput 
                style={[styles.input, !repairType && styles.inputMissing]} 
                value={repairType} 
                onChangeText={setRepairType} 
                placeholder="e.g. Tire Replacement" 
              />
            </View>

            <View style={[styles.formGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>{t('serviceDate')}*</Text>
              <TextInput 
                style={[styles.input, !serviceDate && styles.inputMissing]} 
                value={serviceDate} 
                onChangeText={setServiceDate} 
                placeholder="e.g. 2026-10-01" 
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('serviceCenter')}*</Text>
            <TextInput 
              style={[styles.input, !serviceCenter && styles.inputMissing]} 
              value={serviceCenter} 
              onChangeText={setServiceCenter} 
              placeholder="e.g. National Truck Tyres" 
            />
          </View>

          <View style={styles.formRow}>
            <View style={[styles.formGroup, { flex: 1, marginRight: 8 }]}>
              <Text style={styles.label}>{t('partsCost')}</Text>
              <TextInput 
                style={styles.input} 
                value={partsCost} 
                onChangeText={handlePartsChange} 
                keyboardType="decimal-pad" 
                placeholder="Optional" 
              />
            </View>

            <View style={[styles.formGroup, { flex: 1, marginLeft: 8 }]}>
              <Text style={styles.label}>{t('laborCost')}</Text>
              <TextInput 
                style={styles.input} 
                value={laborCost} 
                onChangeText={handleLaborChange} 
                keyboardType="decimal-pad" 
                placeholder="Optional" 
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('totalRepairCost')}*</Text>
            <TextInput 
              style={[styles.input, styles.totalInput, !totalCost && styles.inputMissing]} 
              value={totalCost} 
              onChangeText={setTotalCost} 
              keyboardType="decimal-pad" 
              placeholder="e.g. 17500.00" 
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Odometer Reading (km)</Text>
            <TextInput 
              style={styles.input} 
              value={odometer} 
              onChangeText={setOdometer} 
              keyboardType="numeric" 
              placeholder="45200" 
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Driver Description / Repair Work Notes</Text>
            <TextInput 
              style={[styles.input, styles.textArea]} 
              value={notes} 
              onChangeText={setNotes} 
              multiline 
              numberOfLines={3} 
              placeholder="Describe repairs performed, replaced parts, warranty notes..." 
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
  lineItemsBox: {
    backgroundColor: '#F0FDFA',
    borderColor: '#99F6E4',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 14,
  },
  lineItemsTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0D9488',
    marginBottom: 6,
  },
  lineItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
    borderBottomWidth: 1,
    borderBottomColor: '#CCFBF1',
  },
  lineItemName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#134E4A',
  },
  lineItemVal: {
    fontSize: 12,
    color: '#0F766E',
    fontWeight: '700',
  },
});
