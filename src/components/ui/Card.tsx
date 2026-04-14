import React from 'react';
import { View, ViewStyle } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'bordered';
  style?: ViewStyle;
}

export default function Card({ children, variant = 'default', style }: CardProps) {
  const baseStyle: ViewStyle = {
    borderRadius: 16,
    padding: 16,
  };

  const variants: Record<string, ViewStyle> = {
    default: { backgroundColor: '#1A1A2E' },
    elevated: { backgroundColor: '#252542' },
    bordered: { backgroundColor: '#1A1A2E', borderWidth: 1, borderColor: '#2D2D4A' },
  };

  return (
    <View style={[baseStyle, variants[variant], style]}>
      {children}
    </View>
  );
}
