import React from 'react';
import { View, Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { getLevelTitle } from '../../lib/constants';

interface LevelBadgeProps {
  level: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function LevelBadge({ level, size = 'md' }: LevelBadgeProps) {
  const color = level >= 30 ? '#FFD700' :
                level >= 20 ? '#A855F7' :
                level >= 10 ? '#3B82F6' :
                level >= 5 ? '#22C55E' :
                '#9CA3AF';

  const dimensions = { sm: 36, md: 48, lg: 64 }[size];
  const fontSize = { sm: 12, md: 16, lg: 22 }[size];
  const iconSize = { sm: 10, md: 14, lg: 18 }[size];

  return (
    <View style={{ alignItems: 'center', gap: 4 }}>
      <View style={{
        width: dimensions,
        height: dimensions,
        borderRadius: dimensions / 2,
        backgroundColor: `${color}22`,
        borderWidth: 2,
        borderColor: color,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <Text style={{ color, fontSize, fontWeight: '800' }}>{level}</Text>
      </View>
      {size !== 'sm' && (
        <Text style={{ color: '#6B7280', fontSize: 10, textAlign: 'center' }}>
          {getLevelTitle(level)}
        </Text>
      )}
    </View>
  );
}
