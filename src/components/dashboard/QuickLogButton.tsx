import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

interface QuickLogButtonProps {
  onPress: () => void;
}

export default function QuickLogButton({ onPress }: QuickLogButtonProps) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      style={{
        position: 'absolute',
        bottom: 24,
        right: 20,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#4f5ff7',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#4f5ff7',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
      }}
    >
      <FontAwesome name="plus" size={24} color="#FFFFFF" />
    </TouchableOpacity>
  );
}
