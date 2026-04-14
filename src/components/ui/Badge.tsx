import React from 'react';
import { View, Text, ViewStyle } from 'react-native';

interface BadgeProps {
  label: string;
  color?: string;
  backgroundColor?: string;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const categoryColors: Record<string, { bg: string; text: string }> = {
  healing: { bg: '#22C55E22', text: '#22C55E' },
  weight_loss: { bg: '#F59E0B22', text: '#F59E0B' },
  growth: { bg: '#3B82F622', text: '#3B82F6' },
  anti_aging: { bg: '#A855F722', text: '#A855F7' },
  cognitive: { bg: '#EC489922', text: '#EC4899' },
  immune: { bg: '#06B6D422', text: '#06B6D4' },
  tanning: { bg: '#F9731622', text: '#F97316' },
};

export default function Badge({ label, color, backgroundColor, size = 'sm', style }: BadgeProps) {
  const preset = categoryColors[label.toLowerCase()] || { bg: backgroundColor || '#252542', text: color || '#9CA3AF' };

  return (
    <View
      style={[
        {
          backgroundColor: preset.bg,
          paddingHorizontal: size === 'sm' ? 8 : 12,
          paddingVertical: size === 'sm' ? 3 : 5,
          borderRadius: 8,
          alignSelf: 'flex-start',
        },
        style,
      ]}
    >
      <Text
        style={{
          color: preset.text,
          fontSize: size === 'sm' ? 11 : 13,
          fontWeight: '600',
          textTransform: 'capitalize',
        }}
      >
        {label.replace('_', ' ')}
      </Text>
    </View>
  );
}
