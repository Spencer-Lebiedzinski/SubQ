import React from 'react';
import { View, Text } from 'react-native';
import ProgressBar from '../ui/ProgressBar';
import { levelProgress, xpForLevel, calculateLevel } from '../../lib/xp';
import { getLevelTitle } from '../../lib/constants';

interface XPBarProps {
  xp: number;
  level: number;
}

export default function XPBar({ xp, level }: XPBarProps) {
  const progress = levelProgress(xp);
  const nextLevelXp = xpForLevel(level + 1);
  const currentLevelXp = xpForLevel(level);
  const title = getLevelTitle(level);

  return (
    <View style={{ marginBottom: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{
            backgroundColor: '#FFD70022',
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
          }}>
            <Text style={{ color: '#FFD700', fontSize: 13, fontWeight: '700' }}>
              LVL {level}
            </Text>
          </View>
          <Text style={{ color: '#9CA3AF', fontSize: 12 }}>{title}</Text>
        </View>
        <Text style={{ color: '#FFD700', fontSize: 12, fontWeight: '600' }}>
          {xp - currentLevelXp} / {nextLevelXp - currentLevelXp} XP
        </Text>
      </View>
      <ProgressBar progress={progress} color="#FFD700" height={6} />
    </View>
  );
}
