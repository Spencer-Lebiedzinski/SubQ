import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import Card from '@/src/components/ui/Card';
import Button from '@/src/components/ui/Button';
import LevelBadge from '@/src/components/gamification/LevelBadge';
import AchievementCard from '@/src/components/gamification/AchievementCard';
import XPBar from '@/src/components/dashboard/XPBar';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { useUserStore } from '@/src/stores/useUserStore';
import { useAchievementStore } from '@/src/stores/useAchievementStore';
import { useSubscription } from '@/src/hooks/useSubscription';
import { getLevelTitle } from '@/src/lib/constants';

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const profile = useUserStore((s) => s.profile);
  const achievements = useAchievementStore((s) => s.achievements);
  const userAchievements = useAchievementStore((s) => s.userAchievements);
  const fetchUserAchievements = useAchievementStore((s) => s.fetchUserAchievements);
  const initAchievements = useAchievementStore((s) => s.initialize);
  const { isPro } = useSubscription();

  useEffect(() => {
    initAchievements();
    if (user?.id) {
      fetchUserAchievements(user.id);
    }
  }, [user?.id]);

  const unlockedSlugs = new Set(userAchievements.map((ua) => ua.achievement?.slug));

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: signOut },
    ]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0F0F1A' }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
      >
        {/* Profile Header */}
        <View style={{ alignItems: 'center', marginBottom: 24 }}>
          <LevelBadge level={profile?.level || 1} size="lg" />
          <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginTop: 12 }}>
            {profile?.display_name || 'Researcher'}
          </Text>
          <Text style={{ color: '#9CA3AF', fontSize: 14, marginTop: 2 }}>
            {getLevelTitle(profile?.level || 1)}
          </Text>

          {/* Subscription Badge */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            marginTop: 12,
            backgroundColor: isPro ? '#4f5ff722' : '#1A1A2E',
            paddingHorizontal: 14,
            paddingVertical: 6,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: isPro ? '#4f5ff744' : '#2D2D4A',
          }}>
            <FontAwesome name={isPro ? 'star' : 'lock'} size={12} color={isPro ? '#4f5ff7' : '#6B7280'} />
            <Text style={{ color: isPro ? '#4f5ff7' : '#6B7280', fontSize: 13, fontWeight: '600' }}>
              {isPro ? 'Pro Member' : 'Free Plan'}
            </Text>
          </View>
        </View>

        {/* XP Progress */}
        <Card style={{ marginBottom: 16 }}>
          <XPBar xp={profile?.xp || 0} level={profile?.level || 1} />
        </Card>

        {/* Stats Grid */}
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
          <StatCard icon="fire" color="#FF6B35" value={profile?.current_streak || 0} label="Streak" />
          <StatCard icon="trophy" color="#FFD700" value={profile?.longest_streak || 0} label="Best Streak" />
          <StatCard icon="certificate" color="#A855F7" value={userAchievements.length} label="Unlocked" />
        </View>

        {/* Upgrade Banner */}
        {!isPro && (
          <TouchableOpacity
            onPress={() => router.push('/(auth)/paywall')}
            style={{
              backgroundColor: '#4f5ff722',
              borderRadius: 16,
              padding: 16,
              borderWidth: 1,
              borderColor: '#4f5ff744',
              marginBottom: 20,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <FontAwesome name="rocket" size={24} color="#4f5ff7" />
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '700' }}>
                Upgrade to Pro
              </Text>
              <Text style={{ color: '#9CA3AF', fontSize: 12 }}>
                Unlock VialVision, full gamification, and more
              </Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#4f5ff7" />
          </TouchableOpacity>
        )}

        {/* Achievements */}
        <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginBottom: 12 }}>
          Achievements ({userAchievements.length}/{achievements.length})
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {achievements.map((ach) => (
            <AchievementCard
              key={ach.id}
              achievement={ach}
              unlocked={unlockedSlugs.has(ach.slug)}
            />
          ))}
        </View>

        {/* Settings */}
        <View style={{ marginTop: 24, gap: 8 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '700', marginBottom: 4 }}>
            Settings
          </Text>
          {isPro && (
            <SettingsRow icon="bell" label="Notifications" onPress={() => {}} />
          )}
          <SettingsRow icon="shield" label="Privacy Policy" onPress={() => {}} />
          <SettingsRow icon="file-text-o" label="Terms of Service" onPress={() => {}} />
          <SettingsRow icon="envelope" label="Contact Support" onPress={() => {}} />

          <Button
            title="Sign Out"
            onPress={handleSignOut}
            variant="danger"
            style={{ marginTop: 12 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ icon, color, value, label }: { icon: string; color: string; value: number; label: string }) {
  return (
    <View style={{
      flex: 1,
      backgroundColor: '#1A1A2E',
      borderRadius: 12,
      padding: 14,
      alignItems: 'center',
      gap: 4,
    }}>
      <FontAwesome name={icon as any} size={18} color={color} />
      <Text style={{ color: '#FFFFFF', fontSize: 20, fontWeight: '800' }}>{value}</Text>
      <Text style={{ color: '#6B7280', fontSize: 11 }}>{label}</Text>
    </View>
  );
}

function SettingsRow({ icon, label, onPress }: { icon: string; label: string; onPress: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1A1A2E',
        borderRadius: 12,
        padding: 14,
        gap: 12,
      }}
    >
      <FontAwesome name={icon as any} size={16} color="#9CA3AF" style={{ width: 24 }} />
      <Text style={{ color: '#FFFFFF', fontSize: 15, flex: 1 }}>{label}</Text>
      <FontAwesome name="chevron-right" size={12} color="#6B7280" />
    </TouchableOpacity>
  );
}
