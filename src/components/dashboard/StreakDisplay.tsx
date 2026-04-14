import React from 'react';
import { View, Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

interface StreakDisplayProps {
  currentStreak: number;
  longestStreak: number;
}

export default function StreakDisplay({ currentStreak, longestStreak }: StreakDisplayProps) {
  const flameSize = Math.min(32, 20 + currentStreak * 0.5);
  const flameColor = currentStreak >= 30 ? '#A855F7' :
                     currentStreak >= 14 ? '#FFD700' :
                     currentStreak >= 7 ? '#FF6B35' :
                     '#F59E0B';

  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#1A1A2E',
      borderRadius: 16,
      padding: 16,
      gap: 16,
    }}>
      <View style={{
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: `${flameColor}15`,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <FontAwesome name="fire" size={flameSize} color={flameColor} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: '#FFFFFF', fontSize: 28, fontWeight: '800' }}>
          {currentStreak}
        </Text>
        <Text style={{ color: '#9CA3AF', fontSize: 13 }}>
          Day Streak
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{ color: '#6B7280', fontSize: 11 }}>BEST</Text>
        <Text style={{ color: '#9CA3AF', fontSize: 18, fontWeight: '700' }}>
          {longestStreak}
        </Text>
      </View>
    </View>
  );
}
