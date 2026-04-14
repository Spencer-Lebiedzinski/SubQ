import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useAchievementStore } from '@/src/stores/useAchievementStore';

const { width, height } = Dimensions.get('window');

export default function AchievementUnlockedModal() {
  const router = useRouter();
  const pendingUnlock = useAchievementStore((s) => s.pendingUnlock);
  const dismissPending = useAchievementStore((s) => s.dismissPending);

  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.5);
  const badgeScale = useSharedValue(0);

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    opacity.value = withTiming(1, { duration: 300 });
    scale.value = withSpring(1, { damping: 12 });
    badgeScale.value = withDelay(300, withSpring(1, { damping: 8 }));
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: badgeScale.value }],
  }));

  const handleDismiss = () => {
    dismissPending();
    router.back();
  };

  if (!pendingUnlock) {
    return null;
  }

  return (
    <Animated.View style={[{
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.85)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 32,
    }, containerStyle]}>
      <Animated.View style={[{
        backgroundColor: '#1A1A2E',
        borderRadius: 24,
        padding: 32,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFD70044',
        width: '100%',
        maxWidth: 340,
      }, cardStyle]}>
        {/* Badge */}
        <Animated.View style={[{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: '#FFD70022',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 20,
          borderWidth: 2,
          borderColor: '#FFD700',
        }, badgeStyle]}>
          <FontAwesome name="trophy" size={36} color="#FFD700" />
        </Animated.View>

        <Text style={{ color: '#FFD700', fontSize: 13, fontWeight: '700', letterSpacing: 2, marginBottom: 8 }}>
          ACHIEVEMENT UNLOCKED
        </Text>

        <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '800', textAlign: 'center', marginBottom: 8 }}>
          {pendingUnlock.name}
        </Text>

        <Text style={{ color: '#9CA3AF', fontSize: 14, textAlign: 'center', marginBottom: 16 }}>
          {pendingUnlock.description}
        </Text>

        {/* XP Reward */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          backgroundColor: '#FFD70022',
          paddingHorizontal: 16,
          paddingVertical: 8,
          borderRadius: 20,
          marginBottom: 24,
        }}>
          <FontAwesome name="star" size={14} color="#FFD700" />
          <Text style={{ color: '#FFD700', fontSize: 16, fontWeight: '800' }}>
            +{pendingUnlock.xp_reward} XP
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleDismiss}
          style={{
            backgroundColor: '#4f5ff7',
            paddingHorizontal: 40,
            paddingVertical: 14,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700' }}>Awesome!</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}
