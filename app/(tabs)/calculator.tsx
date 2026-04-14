import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import Input from '@/src/components/ui/Input';
import Button from '@/src/components/ui/Button';
import Card from '@/src/components/ui/Card';
import SyringeVisual from '@/src/components/calculator/SyringeVisual';
import ResultCard from '@/src/components/calculator/ResultCard';
import { calculateReconstitution } from '@/src/lib/reconstitution';
import { ReconstitutionResult } from '@/src/lib/types';
import { useSubscription } from '@/src/hooks/useSubscription';

export default function CalculatorScreen() {
  const router = useRouter();
  const { isPro } = useSubscription();
  const [vialMg, setVialMg] = useState('');
  const [bacWaterMl, setBacWaterMl] = useState('');
  const [desiredDoseMcg, setDesiredDoseMcg] = useState('');
  const [peptideName, setPeptideName] = useState('');
  const [result, setResult] = useState<ReconstitutionResult | null>(null);

  const handleCalculate = () => {
    const mg = parseFloat(vialMg);
    const ml = parseFloat(bacWaterMl);
    const mcg = parseFloat(desiredDoseMcg);

    if (isNaN(mg) || isNaN(ml) || isNaN(mcg) || mg <= 0 || ml <= 0 || mcg <= 0) {
      Alert.alert('Invalid Input', 'Please enter valid positive numbers for all fields.');
      return;
    }

    const calcResult = calculateReconstitution(mg, ml, mcg);
    setResult(calcResult);
  };

  const handleClear = () => {
    setVialMg('');
    setBacWaterMl('');
    setDesiredDoseMcg('');
    setPeptideName('');
    setResult(null);
  };

  const handleScanVial = () => {
    if (!isPro) {
      Alert.alert(
        'Pro Feature',
        'VialVision is available with SubQ Pro. Upgrade to scan vials automatically.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Upgrade', onPress: () => router.push('/(auth)/paywall') },
        ]
      );
      return;
    }
    router.push('/(modals)/scan-vial');
  };

  // Common presets
  const presets = [
    { label: 'BPC-157 (5mg)', vial: '5', water: '2', dose: '250', name: 'BPC-157' },
    { label: 'Semaglutide (5mg)', vial: '5', water: '2', dose: '250', name: 'Semaglutide' },
    { label: 'Tirzepatide (10mg)', vial: '10', water: '2', dose: '2500', name: 'Tirzepatide' },
    { label: 'CJC/Ipa (5mg)', vial: '5', water: '2.5', dose: '300', name: 'CJC-1295 + Ipamorelin' },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0F0F1A' }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <View>
            <Text style={{ color: '#FFFFFF', fontSize: 28, fontWeight: '800' }}>Calculator</Text>
            <Text style={{ color: '#6B7280', fontSize: 14 }}>Reconstitution helper</Text>
          </View>
          <TouchableOpacity
            onPress={handleScanVial}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              backgroundColor: isPro ? '#A855F722' : '#1A1A2E',
              paddingHorizontal: 14,
              paddingVertical: 10,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: isPro ? '#A855F744' : '#2D2D4A',
            }}
          >
            <FontAwesome name="camera" size={16} color={isPro ? '#A855F7' : '#6B7280'} />
            <Text style={{ color: isPro ? '#A855F7' : '#6B7280', fontSize: 13, fontWeight: '600' }}>
              VialVision
            </Text>
            {!isPro && (
              <View style={{ backgroundColor: '#FFD70022', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4 }}>
                <Text style={{ color: '#FFD700', fontSize: 9, fontWeight: '700' }}>PRO</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Quick Presets */}
        <Text style={{ color: '#9CA3AF', fontSize: 13, fontWeight: '600', marginBottom: 8 }}>Quick Presets</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {presets.map((preset) => (
              <TouchableOpacity
                key={preset.label}
                onPress={() => {
                  setVialMg(preset.vial);
                  setBacWaterMl(preset.water);
                  setDesiredDoseMcg(preset.dose);
                  setPeptideName(preset.name);
                  setResult(null);
                }}
                style={{
                  backgroundColor: '#1A1A2E',
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: '#2D2D4A',
                }}
              >
                <Text style={{ color: '#9CA3AF', fontSize: 13 }}>{preset.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Input Form */}
        <Card variant="bordered">
          <Input
            label="Peptide Name (optional)"
            placeholder="e.g. BPC-157"
            value={peptideName}
            onChangeText={setPeptideName}
          />
          <Input
            label="Vial Size"
            placeholder="e.g. 5"
            value={vialMg}
            onChangeText={setVialMg}
            keyboardType="decimal-pad"
            suffix="mg"
          />
          <Input
            label="Bacteriostatic Water"
            placeholder="e.g. 2"
            value={bacWaterMl}
            onChangeText={setBacWaterMl}
            keyboardType="decimal-pad"
            suffix="mL"
          />
          <Input
            label="Desired Dose"
            placeholder="e.g. 250"
            value={desiredDoseMcg}
            onChangeText={setDesiredDoseMcg}
            keyboardType="decimal-pad"
            suffix="mcg"
            containerStyle={{ marginBottom: 0 }}
          />
        </Card>

        {/* Buttons */}
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
          <Button
            title="Calculate"
            onPress={handleCalculate}
            size="lg"
            style={{ flex: 1 }}
          />
          <Button
            title="Clear"
            onPress={handleClear}
            variant="secondary"
            size="lg"
            style={{ flex: 0.4 }}
          />
        </View>

        {/* Results */}
        {result && (
          <View style={{ marginTop: 20 }}>
            <View style={{ flexDirection: 'row', gap: 16 }}>
              <View style={{ flex: 1 }}>
                <ResultCard
                  result={result}
                  peptideName={peptideName || undefined}
                  vialMg={parseFloat(vialMg)}
                  bacWaterMl={parseFloat(bacWaterMl)}
                  desiredDoseMcg={parseFloat(desiredDoseMcg)}
                />
              </View>
            </View>
            <View style={{ alignItems: 'center', marginTop: 16 }}>
              <SyringeVisual unitsPerDose={result.units_per_dose} />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
