import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import XPBar from '@/src/components/dashboard/XPBar';
import StreakDisplay from '@/src/components/dashboard/StreakDisplay';
import TodaysDoses from '@/src/components/dashboard/TodaysDoses';
import QuickLogButton from '@/src/components/dashboard/QuickLogButton';
import XPPopup from '@/src/components/gamification/XPPopup';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { useUserStore } from '@/src/stores/useUserStore';
import { useProtocolStore } from '@/src/stores/useProtocolStore';
import { useDoseStore } from '@/src/stores/useDoseStore';
import { useAchievementStore } from '@/src/stores/useAchievementStore';
import { Protocol } from '@/src/lib/types';

export default function DashboardScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const profile = useUserStore((s) => s.profile);
  const fetchProfile = useUserStore((s) => s.fetchProfile);
  const protocols = useProtocolStore((s) => s.protocols);
  const fetchProtocols = useProtocolStore((s) => s.fetchProtocols);
  const todaysDoses = useDoseStore((s) => s.todaysDoses);
  const fetchDoses = useDoseStore((s) => s.fetchDoses);
  const initAchievements = useAchievementStore((s) => s.initialize);
  const [refreshing, setRefreshing] = useState(false);
  const [xpPopup, setXpPopup] = useState<{ amount: number; reason: string } | null>(null);

  useEffect(() => {
    if (user?.id) {
      fetchProfile(user.id);
      fetchProtocols(user.id);
      fetchDoses(user.id);
      initAchievements();
    }
  }, [user?.id]);

  const onRefresh = async () => {
    if (!user?.id) return;
    setRefreshing(true);
    await Promise.all([
      fetchProfile(user.id),
      fetchProtocols(user.id),
      fetchDoses(user.id),
    ]);
    setRefreshing(false);
  };

  const handleLogDose = (protocol: Protocol) => {
    router.push({
      pathname: '/(modals)/log-dose',
      params: { protocolId: protocol.id, protocolName: protocol.name, doseMcg: protocol.dose_mcg.toString() },
    });
  };

  const handleQuickLog = () => {
    if (protocols.length > 0) {
      handleLogDose(protocols[0]);
    } else {
      router.push('/(modals)/add-protocol');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0F0F1A' }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4f5ff7" />}
      >
        {/* Header */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ color: '#6B7280', fontSize: 14 }}>Welcome back</Text>
          <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '800' }}>
            {profile?.display_name || 'Researcher'}
          </Text>
        </View>

        {/* XP Bar */}
        <XPBar xp={profile?.xp || 0} level={profile?.level || 1} />

        {/* Streak */}
        <View style={{ marginTop: 16 }}>
          <StreakDisplay
            currentStreak={profile?.current_streak || 0}
            longestStreak={profile?.longest_streak || 0}
          />
        </View>

        {/* Today's Doses */}
        <View style={{ marginTop: 20 }}>
          <TodaysDoses
            protocols={protocols}
            todaysDoses={todaysDoses}
            onLogDose={handleLogDose}
          />
        </View>

        {/* Quick Stats */}
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
          <View style={{
            flex: 1,
            backgroundColor: '#1A1A2E',
            borderRadius: 12,
            padding: 14,
            alignItems: 'center',
          }}>
            <Text style={{ color: '#4f5ff7', fontSize: 24, fontWeight: '800' }}>
              {protocols.length}
            </Text>
            <Text style={{ color: '#6B7280', fontSize: 12 }}>Active</Text>
          </View>
          <View style={{
            flex: 1,
            backgroundColor: '#1A1A2E',
            borderRadius: 12,
            padding: 14,
            alignItems: 'center',
          }}>
            <Text style={{ color: '#22C55E', fontSize: 24, fontWeight: '800' }}>
              {todaysDoses.length}
            </Text>
            <Text style={{ color: '#6B7280', fontSize: 12 }}>Logged Today</Text>
          </View>
          <View style={{
            flex: 1,
            backgroundColor: '#1A1A2E',
            borderRadius: 12,
            padding: 14,
            alignItems: 'center',
          }}>
            <Text style={{ color: '#FFD700', fontSize: 24, fontWeight: '800' }}>
              {profile?.xp || 0}
            </Text>
            <Text style={{ color: '#6B7280', fontSize: 12 }}>Total XP</Text>
          </View>
        </View>
      </ScrollView>

      <QuickLogButton onPress={handleQuickLog} />

      {xpPopup && (
        <XPPopup
          amount={xpPopup.amount}
          reason={xpPopup.reason}
          onDone={() => setXpPopup(null)}
        />
      )}
    </SafeAreaView>
  );
}
