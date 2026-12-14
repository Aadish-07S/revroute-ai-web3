import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Alert, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import Header from '../../components/Header';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { colors } from '../../theme/colors';
import { driverApi } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n';

export default function AddFuelScreen({ onBack, onNavigateToReview }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState(null);

  // Demo sample receipt options for instant testing
  const sampleReceipts = [
    {
      name: 'IndianOil Fuel Slip #1042.jpg',
      type: 'image/jpeg',
      uri: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500',
      mockOcr: {
        liters_filled: 120.5,
        price_per_liter: 94.20,
        total_cost: 11351.10,
        fuel_station: 'IndianOil Express Highway Station, Pune',
        fuel_date: new Date().toISOString().split('T')[0],
        odometer_reading: 45200,
        raw_text: 'INDIANOIL FUEL RECEIPT\nDate: 2026-10-01\nLiters: 120.5 L\nRate: 94.20 Rs/L\nTotal: 11,351.10 Rs\nOdometer: 45200 km',
      }
    },
    {
      name: 'BPCL Petrol Pump Receipt.pdf',
      type: 'application/pdf',
      uri: 'https://images.unsplash.com/photo-1527018601619-a508a2be00d6?w=500',
      mockOcr: {
        liters_filled: 85.0,
        price_per_liter: 92.50,
        total_cost: 7862.50,
        fuel_station: 'Bharat Petroleum Services, Mumbai',
        fuel_date: new Date().toISOString().split('T')[0],
        odometer_reading: 45850,
        raw_text: 'BPCL PETROL PUMP\nDate: 2026-10-01\nLiters: 85.0 L\nRate: 92.50 Rs/L\nTotal: 7,862.50 Rs\nOdometer: 45850 km',
      }
    }
  ];

  const handleSelectSample = (sample) => {
    setSelectedDoc(sample);
  };

  const handleTakePhoto = async () => {
    try {
      const permRes = await ImagePicker.requestCameraPermissionsAsync();
      if (!permRes.granted) {
        Alert.alert('Camera Permission Required', 'Camera permission is required to photograph bills.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const photo = result.assets[0];
        setSelectedDoc({
          name: photo.fileName || `fuel_bill_photo_${Date.now()}.jpg`,
          type: 'image/jpeg',
          uri: photo.uri,
          isCamera: true,
        });
      }
    } catch (err) {
      Alert.alert('Camera Error', 'Unable to capture bill. Please try again.');
    }
  };

  const handleUploadAndAnalyze = async () => {
    if (!selectedDoc) {
      Alert.alert('No Document Selected', 'Please capture a photo or select a receipt image/PDF first.');
      return;
    }

    setLoading(true);
    try {
      let res;
      try {
        res = await driverApi.uploadDocument(selectedDoc.uri, selectedDoc.name, selectedDoc.type, 'fuel', user?.id || 2);
      } catch (err) {
        console.warn('Backend upload notice:', err.message);
        res = {
          filename: selectedDoc.name,
          document_url: selectedDoc.uri,
          doc_type: 'fuel',
          ocr_data: selectedDoc.mockOcr,
        };
      }

      setLoading(false);

      const resolvedUrl = res.document_url ? driverApi.resolveDocumentUrl(res.document_url) : (res.file_url || selectedDoc.uri);
      const combinedOcr = {
        ...(selectedDoc.mockOcr || {}),
        ...(res.extraction?.extracted_fields || res.ocr_data || {}),
      };

      onNavigateToReview({
        file_name: res.filename || res.file_name || selectedDoc.name,
        file_url: resolvedUrl,
        ocr_extracted: combinedOcr,
        ocr_meta: res.extraction || {},
      });
    } catch (error) {
      setLoading(false);
      Alert.alert('OCR Processing Notice', 'Could not read this bill completely. Please verify fields on the next screen.');
    }
  };

  return (
    <View style={styles.container}>
      <Header 
        title={t('addFuel')} 
        subtitle={t('fuelBillSubtitle')} 
        showBack={true}
        onBack={onBack}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.uploadCard}>
          <Text style={styles.cardTitle}>📷 {t('captureFuelBill')}</Text>
          <Text style={styles.cardSubtitle}>
            {t('fuelBillSubtitle')}
          </Text>

          <TouchableOpacity style={styles.cameraBtn} onPress={handleTakePhoto}>
            <Text style={styles.cameraIcon}>📷</Text>
            <Text style={styles.cameraBtnText}>{t('takePhoto')}</Text>
          </TouchableOpacity>

          <View style={styles.sampleContainer}>
            <Text style={styles.sectionLabel}>{t('sampleReceipts')}</Text>
            {sampleReceipts.map((sample, idx) => {
              const isSelected = selectedDoc?.name === sample.name;
              return (
                <TouchableOpacity
                  key={idx}
                  style={[styles.sampleCard, isSelected && styles.sampleCardSelected]}
                  onPress={() => handleSelectSample(sample)}
                >
                  <View style={styles.sampleIconBox}>
                    <Text style={styles.sampleIcon}>{sample.type.includes('pdf') ? '📄' : '🖼️'}</Text>
                  </View>
                  <View style={styles.sampleInfo}>
                    <Text style={[styles.sampleName, isSelected && styles.sampleNameSelected]}>
                      {sample.name}
                    </Text>
                    <Text style={styles.sampleMeta}>
                      Preset: {sample.mockOcr.liters_filled}L @ ₹{sample.mockOcr.price_per_liter}/L
                    </Text>
                  </View>
                  {isSelected && <Text style={styles.checkMark}>✓</Text>}
                </TouchableOpacity>
              );
            })}
          </View>

          {selectedDoc && (
            <View style={styles.previewBox}>
              <View style={styles.previewHeaderRow}>
                <Text style={styles.previewTitle}>
                  {selectedDoc.isCamera ? '📷 Captured Photo Preview:' : 'Selected File Preview:'}
                </Text>
                {selectedDoc.isCamera && (
                  <TouchableOpacity onPress={handleTakePhoto}>
                    <Text style={styles.retakeText}>Retake Photo</Text>
                  </TouchableOpacity>
                )}
              </View>
              {selectedDoc.type.includes('image') ? (
                <Image source={{ uri: selectedDoc.uri }} style={styles.previewImage} resizeMode="cover" />
              ) : (
                <View style={styles.pdfPreview}>
                  <Text style={styles.pdfIcon}>📄</Text>
                  <Text style={styles.pdfName}>{selectedDoc.name}</Text>
                </View>
              )}
            </View>
          )}

          <Button
            title={loading ? t('processing') : `⚡ ${t('uploadAnalyze')}`}
            onPress={handleUploadAndAnalyze}
            disabled={loading || !selectedDoc}
            style={styles.submitBtn}
          />
          {loading && <ActivityIndicator color={colors.primary} style={{ marginTop: 12 }} />}
        </Card>

        <Card style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Important Driver Guidelines:</Text>
          <Text style={styles.bullet}>• Ensure total bill amount and station stamp are clearly visible.</Text>
          <Text style={styles.bullet}>• Verify extracted fuel liters before final submission.</Text>
          <Text style={styles.bullet}>• All submissions undergo automated leakage audit against carrier benchmarks.</Text>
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
    paddingBottom: 30,
  },
  uploadCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: colors.textMuted,
    lineHeight: 18,
    marginBottom: 16,
  },
  cameraBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justify: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  cameraIcon: {
    fontSize: 20,
    marginRight: 10,
    color: '#FFFFFF',
  },
  cameraBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 10,
  },
  sampleContainer: {
    marginBottom: 16,
  },
  sampleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
    marginBottom: 10,
  },
  sampleCardSelected: {
    borderColor: colors.primary,
    backgroundColor: '#EFF6FF',
  },
  sampleIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sampleIcon: {
    fontSize: 18,
  },
  sampleInfo: {
    flex: 1,
  },
  sampleName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  sampleNameSelected: {
    color: colors.primary,
  },
  sampleMeta: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  checkMark: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
  },
  previewBox: {
    marginTop: 10,
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
  },
  previewHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  previewTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  retakeText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  previewImage: {
    width: '100%',
    height: 180,
    borderRadius: 6,
  },
  pdfPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },
  pdfIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  pdfName: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  submitBtn: {
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 8,
  },
  bullet: {
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 20,
    marginBottom: 4,
  },
});
