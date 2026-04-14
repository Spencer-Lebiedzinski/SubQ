import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import * as Haptics from 'expo-haptics';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

const variantStyles: Record<string, { bg: string; text: string; border: string }> = {
  primary: { bg: '#4f5ff7', text: '#FFFFFF', border: 'transparent' },
  secondary: { bg: '#252542', text: '#FFFFFF', border: '#2D2D4A' },
  ghost: { bg: 'transparent', text: '#9CA3AF', border: 'transparent' },
  danger: { bg: '#EF4444', text: '#FFFFFF', border: 'transparent' },
};

const sizeStyles: Record<string, { h: number; px: number; fontSize: number }> = {
  sm: { h: 36, px: 12, fontSize: 13 },
  md: { h: 48, px: 20, fontSize: 15 },
  lg: { h: 56, px: 24, fontSize: 17 },
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  style,
}: ButtonProps) {
  const v = variantStyles[variant];
  const s = sizeStyles[size];

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        {
          backgroundColor: disabled ? '#374151' : v.bg,
          height: s.h,
          paddingHorizontal: s.px,
          borderRadius: 12,
          borderWidth: v.border !== 'transparent' ? 1 : 0,
          borderColor: v.border,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={v.text} size="small" />
      ) : (
        <>
          {icon}
          <Text style={{ color: v.text, fontSize: s.fontSize, fontWeight: '600' }}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}
