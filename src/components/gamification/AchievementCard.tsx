import React from 'react';
import { View, Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Achievement } from '../../lib/types';

interface AchievementCardProps {
  achievement: Achievement;
  unlocked: boolean;
  unlockedAt?: string;
}

const iconMap: Record<string, string> = {
  syringe: 'eyedropper',
  camera: 'camera',
  flame: 'fire',
  crown: 'trophy',
  chart: 'bar-chart',
  trophy: 'trophy',
  layers: 'clone',
  rotate: 'refresh',
  calculator: 'calculator',
  star: 'star',
  medal: 'certificate',
};

export default function AchievementCard({ achievement, unlocked, unlockedAt }: AchievementCardProps) {
  const iconName = (iconMap[achievement.icon_name] || 'star') as any;

  return (
    <View style={{
      backgroundColor: unlocked ? '#1A1A2E' : '#0F0F1A',
      borderRadius: 12,
      padding: 12,
      borderWidth: 1,
      borderColor: unlocked ? '#FFD70033' : '#2D2D4A',
      opacity: unlocked ? 1 : 0.5,
      width: '48%',
      marginBottom: 8,
    }}>
      <View style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: unlocked ? '#FFD70022' : '#252542',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
      }}>
        <FontAwesome name={iconName} size={18} color={unlocked ? '#FFD700' : '#6B7280'} />
      </View>
      <Text style={{
        color: unlocked ? '#FFFFFF' : '#6B7280',
        fontSize: 13,
        fontWeight: '700',
        marginBottom: 2,
      }}>
        {achievement.name}
      </Text>
      <Text style={{ color: '#6B7280', fontSize: 11 }}>
        {achievement.description}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 4 }}>
        <FontAwesome name="star" size={10} color="#FFD700" />
        <Text style={{ color: '#FFD700', fontSize: 11, fontWeight: '600' }}>
          {achievement.xp_reward} XP
        </Text>
      </View>
    </View>
  );
}
