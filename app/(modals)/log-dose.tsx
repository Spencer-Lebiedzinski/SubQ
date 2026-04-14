import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Button from '@/src/components/ui/Button';
import Input from '@/src/components/ui/Input';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { useUserStore } from '@/src/stores/useUserStore';
import { useDoseStore } from '@/src/stores/useDoseStore';
import { useProtocolStore } from '@/src/stores/useProtocolStore';
import { useAchievementStore } from '@/src/stores/useAchievementStore';
import { calculateDoseXP } from '@/src/services/gamification';
import { InjectionSite, INJECTION_SITE_LABELS } from '@/src/lib/types';

const injectionSites: InjectionSite[] = [
  'abdomen_left', 'abdomen_right',
  'thigh_left', 'thigh_right',
  'delt_left', 'delt_right',
  'glute_left', 'glute_right',
];

export default function LogDoseModal() {
  const router = useRouter();
  const params = useLocalSearchParams<{ protocolId: string; protocolName: string; doseMcg: string }>();
  const user = useAuthStore((s) => s.user);
  const profile = useUserStore((s) => s.profile);
  const addXP = useUserStore((s) => s.addXP);
  const updateStreak = useUserStore((s) => s.updateStreak);
  const logDose = useDoseStore((s) => s.logDose);
  const protocols = useProtocolStore((s) => s.protocols);
  const doses = useDoseStore((s) => s.doses);
  const checkAndUnlock = useAchievementStore((s) => s.checkAndUnlock);

  const [selectedSite, setSelectedSite] = useState<InjectionSite>('abdomen_left');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const protocol = protocols.find((p) => p.id === params.protocolId);

  const handleLog = async () => {
    if (!user?.id || !params.protocolId) return;
    setLoading(true);

    // Calculate XP
    const xpEvent = calculateDoseXP({
      scheduledTime: protocol?.time_of_day || null,
      loggedAt: new Date(),
      currentStreak: profile?.current_streak || 0,
      currentXp: profile?.xp || 0,
      lastLogDate: profile?.last_log_date || null,
    });

    // Log the dose
    const dose = await logDose({
      user_id: user.id,
      protocol_id: params.protocolId,
      dose_mcg: parseInt(params.doseMcg) || 0,
      injection_site: selectedSite,
      notes,
      xp_earned: xpEvent.xpEarned,
    });

    if (dose) {
      // Update XP and streak
      await addXP(xpEvent.xpEarned);
      await updateStreak(xpEvent.newStreak);

      // Check achievements
      const uniqueSites = new Set(doses.map((d) => d.injection_site));
      uniqueSites.add(selectedSite);

      await checkAndUnlock(user.id, {
        totalLogs: doses.length + 1,
        currentStreak: xpEvent.newStreak,
        activeProtocols: protocols.length,
        sitesUsed: uniqueSites.size,
        level: profile?.level || 1,
        calculationsSaved: 0,
        hasScanned: false,
        hasLoggedFirst: true,
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    setLoading(false);
    router.back();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0F0F1A' }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <View>
            <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '800' }}>Log Dose</Text>
            <Text style={{ color: '#4f5ff7', fontSize: 15, marginTop: 2 }}>
              {params.protocolName}
            </Text>
          </View>
          <TouchableOpacity onPress={() => router.back()}>
            <FontAwesome name="times" size={24} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Dose Info */}
        <View style={{
          backgroundColor: '#1A1A2E',
          borderRadius: 12,
          padding: 16,
          alignItems: 'center',
          marginBottom: 24,
        }}>
          <Text style={{ color: '#FFFFFF', fontSize: 36, fontWeight: '800' }}>
            {params.doseMcg}
          </Text>
          <Text style={{ color: '#6B7280', fontSize: 14 }}>mcg</Text>
        </View>

        {/* Injection Site */}
        <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700', marginBottom: 12 }}>
          Injection Site
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          {injectionSites.map((site) => (
            <TouchableOpacity
              key={site}
              onPress={() => {
                setSelectedSite(site);
                Haptics.selectionAsync();
              }}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 10,
                borderRadius: 10,
                backgroundColor: selectedSite === site ? '#4f5ff722' : '#1A1A2E',
                borderWidth: 1,
                borderColor: selectedSite === site ? '#4f5ff7' : '#2D2D4A',
              }}
            >
              <Text style={{
                color: selectedSite === site ? '#4f5ff7' : '#9CA3AF',
                fontSize: 13,
                fontWeight: '600',
              }}>
                {INJECTION_SITE_LABELS[site]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Notes */}
        <Input
          label="Notes (optional)"
          placeholder="Any notes about this dose..."
          value={notes}
          onChangeText={setNotes}
          multiline
        />

        {/* XP Preview */}
        <View style={{
          backgroundColor: '#FFD70011',
          borderRadius: 12,
          padding: 14,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          marginBottom: 24,
          borderWidth: 1,
          borderColor: '#FFD70022',
        }}>
          <FontAwesome name="star" size={18} color="#FFD700" />
          <Text style={{ color: '#FFD700', fontSize: 14, fontWeight: '600' }}>
            You'll earn at least +25 XP for this dose
          </Text>
        </View>

        {/* Log Button */}
        <Button
          title="Log Dose"
          onPress={handleLog}
          loading={loading}
          size="lg"
          icon={<FontAwesome name="check" size={16} color="#FFFFFF" />}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
