import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import Button from '@/src/components/ui/Button';
import { parseVialLabel } from '@/src/lib/reconstitution';

export default function ScanVialModal() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(false);
  const cameraRef = useRef<any>(null);

  const handleCapture = async () => {
    if (!cameraRef.current) return;
    setScanning(true);

    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });

      // In a production app, we'd use ML Kit here to extract text.
      // For now, simulate OCR result
      setTimeout(() => {
        // Simulated scan result - in production, this would use
        // @react-native-ml-kit/text-recognition to process the photo
        const simulatedText = 'BPC-157 5mg';
        const result = parseVialLabel(simulatedText);

        setScanning(false);
        setScanned(true);

        if (result.peptideName || result.vialMg) {
          Alert.alert(
            'Vial Scanned!',
            `Detected: ${result.peptideName || 'Unknown'} - ${result.vialMg || '?'}mg`,
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Use in Calculator',
                onPress: () => {
                  router.back();
                  // In production, pass scanned data back to calculator
                },
              },
            ]
          );
        } else {
          Alert.alert(
            'Could not read label',
            'Try holding the camera closer to the vial label, or enter values manually.',
            [{ text: 'OK', onPress: () => setScanned(false) }]
          );
        }
      }, 1500);
    } catch (err) {
      setScanning(false);
      Alert.alert('Error', 'Failed to capture image');
    }
  };

  if (!permission) {
    return <View style={{ flex: 1, backgroundColor: '#0F0F1A' }} />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0F0F1A', justifyContent: 'center', alignItems: 'center', padding: 40 }}>
        <FontAwesome name="camera" size={48} color="#4f5ff7" />
        <Text style={{ color: '#FFFFFF', fontSize: 20, fontWeight: '700', marginTop: 20, textAlign: 'center' }}>
          Camera Access Required
        </Text>
        <Text style={{ color: '#9CA3AF', fontSize: 14, marginTop: 8, textAlign: 'center', lineHeight: 22 }}>
          VialVision needs camera access to scan your peptide vial labels.
        </Text>
        <Button
          title="Grant Access"
          onPress={requestPermission}
          size="lg"
          style={{ marginTop: 24, width: '100%' }}
        />
        <Button
          title="Go Back"
          onPress={() => router.back()}
          variant="ghost"
          style={{ marginTop: 12 }}
        />
      </SafeAreaView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#000000' }}>
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing="back"
      >
        {/* Overlay */}
        <SafeAreaView style={{ flex: 1 }}>
          {/* Top bar */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 }}>
            <TouchableOpacity onPress={() => router.back()}>
              <FontAwesome name="times" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <View style={{
              backgroundColor: '#A855F744',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 8,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
            }}>
              <FontAwesome name="eye" size={14} color="#A855F7" />
              <Text style={{ color: '#A855F7', fontSize: 13, fontWeight: '700' }}>VialVision</Text>
            </View>
          </View>

          {/* Scanning frame */}
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <View style={{
              width: 260,
              height: 160,
              borderWidth: 2,
              borderColor: scanning ? '#A855F7' : '#FFFFFF88',
              borderRadius: 16,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              {scanning && (
                <Text style={{ color: '#A855F7', fontSize: 14, fontWeight: '600' }}>
                  Scanning...
                </Text>
              )}
            </View>
            <Text style={{ color: '#FFFFFF', fontSize: 14, marginTop: 16, textAlign: 'center' }}>
              Point camera at the vial label
            </Text>
          </View>

          {/* Capture button */}
          <View style={{ alignItems: 'center', paddingBottom: 40 }}>
            <TouchableOpacity
              onPress={handleCapture}
              disabled={scanning}
              style={{
                width: 72,
                height: 72,
                borderRadius: 36,
                borderWidth: 4,
                borderColor: '#FFFFFF',
                justifyContent: 'center',
                alignItems: 'center',
                opacity: scanning ? 0.5 : 1,
              }}
            >
              <View style={{
                width: 58,
                height: 58,
                borderRadius: 29,
                backgroundColor: '#FFFFFF',
              }} />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}
