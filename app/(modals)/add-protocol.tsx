import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import Button from '@/src/components/ui/Button';
import Input from '@/src/components/ui/Input';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { useProtocolStore } from '@/src/stores/useProtocolStore';
import { DoseFrequency, FREQUENCY_LABELS } from '@/src/lib/types';
import peptidesData from '@/src/data/peptides.json';
import { format } from 'date-fns';

const frequencies: DoseFrequency[] = ['daily', 'eod', '5on2off', 'mon_wed_fri', 'weekly'];

export default function AddProtocolModal() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const addProtocol = useProtocolStore((s) => s.addProtocol);

  const [step, setStep] = useState(1);
  const [selectedPeptide, setSelectedPeptide] = useState<string | null>(null);
  const [customName, setCustomName] = useState('');
  const [doseMcg, setDoseMcg] = useState('');
  const [frequency, setFrequency] = useState<DoseFrequency>('daily');
  const [timeOfDay, setTimeOfDay] = useState('08:00');
  const [vialMg, setVialMg] = useState('');
  const [bacWaterMl, setBacWaterMl] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const peptide = peptidesData.find((p) => p.id === selectedPeptide);
  const filteredPeptides = peptidesData.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectPeptide = (id: string) => {
    setSelectedPeptide(id);
    const p = peptidesData.find((x) => x.id === id);
    if (p) {
      setCustomName(p.name);
      setDoseMcg(p.typical_dose_mcg.toString());
    }
    setStep(2);
  };

  const handleSave = async () => {
    if (!user?.id || !customName) return;
    if (!doseMcg || parseInt(doseMcg) <= 0) {
      Alert.alert('Error', 'Please enter a valid dose');
      return;
    }

    setLoading(true);
    await addProtocol({
      user_id: user.id,
      peptide_id: selectedPeptide || '',
      name: customName,
      dose_mcg: parseInt(doseMcg),
      frequency,
      time_of_day: timeOfDay,
      start_date: format(new Date(), 'yyyy-MM-dd'),
      end_date: null,
      is_active: true,
      vial_mg: parseFloat(vialMg) || 0,
      bac_water_ml: parseFloat(bacWaterMl) || 0,
    });
    setLoading(false);
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0F0F1A' }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 100 }} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            {step > 1 && (
              <TouchableOpacity onPress={() => setStep(step - 1)}>
                <FontAwesome name="arrow-left" size={18} color="#9CA3AF" />
              </TouchableOpacity>
            )}
            <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '800' }}>
              {step === 1 ? 'Select Peptide' : 'Protocol Details'}
            </Text>
          </View>
          <TouchableOpacity onPress={() => router.back()}>
            <FontAwesome name="times" size={24} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {step === 1 && (
          <>
            {/* Search */}
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#1A1A2E',
              borderRadius: 12,
              paddingHorizontal: 14,
              borderWidth: 1,
              borderColor: '#2D2D4A',
              marginBottom: 16,
            }}>
              <FontAwesome name="search" size={14} color="#6B7280" />
              <Input
                placeholder="Search peptides..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                containerStyle={{ flex: 1, marginBottom: 0, marginLeft: 8 }}
              />
            </View>

            {/* Custom entry */}
            <TouchableOpacity
              onPress={() => {
                setSelectedPeptide(null);
                setStep(2);
              }}
              style={{
                backgroundColor: '#252542',
                borderRadius: 12,
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                marginBottom: 12,
                borderWidth: 1,
                borderColor: '#2D2D4A',
                borderStyle: 'dashed',
              }}
            >
              <FontAwesome name="plus" size={18} color="#4f5ff7" />
              <Text style={{ color: '#4f5ff7', fontSize: 15, fontWeight: '600' }}>Custom Peptide</Text>
            </TouchableOpacity>

            {/* Peptide list */}
            {filteredPeptides.map((p) => (
              <TouchableOpacity
                key={p.id}
                onPress={() => handleSelectPeptide(p.id)}
                style={{
                  backgroundColor: '#1A1A2E',
                  borderRadius: 12,
                  padding: 14,
                  marginBottom: 8,
                  borderWidth: 1,
                  borderColor: '#2D2D4A',
                }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>{p.name}</Text>
                <Text style={{ color: '#6B7280', fontSize: 12, marginTop: 2 }}>
                  Typical: {p.typical_dose_mcg}mcg | {p.category.replace('_', ' ')}
                </Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        {step === 2 && (
          <>
            <Input
              label="Protocol Name"
              placeholder="e.g. BPC-157 Morning"
              value={customName}
              onChangeText={setCustomName}
            />
            <Input
              label="Dose per Injection"
              placeholder="e.g. 250"
              value={doseMcg}
              onChangeText={setDoseMcg}
              keyboardType="decimal-pad"
              suffix="mcg"
            />

            {/* Frequency */}
            <Text style={{ color: '#9CA3AF', fontSize: 13, fontWeight: '500', marginBottom: 8 }}>Frequency</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {frequencies.map((f) => (
                <TouchableOpacity
                  key={f}
                  onPress={() => setFrequency(f)}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    borderRadius: 10,
                    backgroundColor: frequency === f ? '#4f5ff722' : '#1A1A2E',
                    borderWidth: 1,
                    borderColor: frequency === f ? '#4f5ff7' : '#2D2D4A',
                  }}
                >
                  <Text style={{
                    color: frequency === f ? '#4f5ff7' : '#9CA3AF',
                    fontSize: 13,
                    fontWeight: '600',
                  }}>
                    {FREQUENCY_LABELS[f]}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Time */}
            <Input
              label="Time of Day"
              placeholder="08:00"
              value={timeOfDay}
              onChangeText={setTimeOfDay}
            />

            {/* Vial Info */}
            <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700', marginTop: 8, marginBottom: 12 }}>
              Vial Info (optional)
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Input
                label="Vial Size"
                placeholder="5"
                value={vialMg}
                onChangeText={setVialMg}
                keyboardType="decimal-pad"
                suffix="mg"
                containerStyle={{ flex: 1 }}
              />
              <Input
                label="BAC Water"
                placeholder="2"
                value={bacWaterMl}
                onChangeText={setBacWaterMl}
                keyboardType="decimal-pad"
                suffix="mL"
                containerStyle={{ flex: 1 }}
              />
            </View>

            <Button
              title="Create Protocol"
              onPress={handleSave}
              loading={loading}
              size="lg"
              style={{ marginTop: 16 }}
              icon={<FontAwesome name="check" size={16} color="#FFFFFF" />}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
