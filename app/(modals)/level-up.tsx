import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import LevelBadge from '@/src/components/gamification/LevelBadge';
import { getLevelTitle } from '@/src/lib/constants';

export default function LevelUpModal() {
  const router = useRouter();
  const { level } = useLocalSearchParams<{ level: string }>();
  const newLevel = parseInt(level || '1');

  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.3);
  const badgeRotation = useSharedValue(0);
  const glowOpacity = useSharedValue(0);

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    opacity.value = withTiming(1, { duration: 400 });
    scale.value = withSpring(1, { damping: 10, stiffness: 100 });
    badgeRotation.value = withSequence(
      withTiming(10, { duration: 150 }),
      withTiming(-10, { duration: 150 }),
      withTiming(0, { duration: 150 })
    );
    glowOpacity.value = withDelay(400, withSequence(
      withTiming(0.6, { duration: 600 }),
      withTiming(0.2, { duration: 600 }),
      withTiming(0.6, { duration: 600 }),
    ));
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const badgeAnimStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${badgeRotation.value}deg` }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <Animated.View style={[{
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.9)',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 32,
    }, containerStyle]}>
      {/* Glow effect */}
      <Animated.View style={[{
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: '#4f5ff7',
      }, glowStyle]} />

      <Animated.View style={[{
        backgroundColor: '#1A1A2E',
        borderRadius: 24,
        padding: 40,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#4f5ff744',
        width: '100%',
        maxWidth: 340,
      }, cardStyle]}>
        <Text style={{ color: '#4f5ff7', fontSize: 13, fontWeight: '700', letterSpacing: 3, marginBottom: 20 }}>
          LEVEL UP!
        </Text>

        <Animated.View style={badgeAnimStyle}>
          <LevelBadge level={newLevel} size="lg" />
        </Animated.View>

        <Text style={{ color: '#FFFFFF', fontSize: 28, fontWeight: '800', marginTop: 20, textAlign: 'center' }}>
          Level {newLevel}
        </Text>

        <Text style={{ color: '#9CA3AF', fontSize: 16, marginTop: 4 }}>
          {getLevelTitle(newLevel)}
        </Text>

        <View style={{
          backgroundColor: '#4f5ff722',
          borderRadius: 12,
          padding: 12,
          marginTop: 20,
          width: '100%',
          alignItems: 'center',
        }}>
          <Text style={{ color: '#9CA3AF', fontSize: 13 }}>
            Keep going! Consistency is your superpower.
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            backgroundColor: '#4f5ff7',
            paddingHorizontal: 40,
            paddingVertical: 14,
            borderRadius: 12,
            marginTop: 24,
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700' }}>Let's Go!</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}
