import React from 'react';
import { View, TextInput, Text, TextInputProps, ViewStyle } from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  suffix?: string;
  containerStyle?: ViewStyle;
}

export default function Input({ label, error, suffix, containerStyle, ...props }: InputProps) {
  return (
    <View style={[{ marginBottom: 16 }, containerStyle]}>
      {label && (
        <Text style={{ color: '#9CA3AF', fontSize: 13, marginBottom: 6, fontWeight: '500' }}>
          {label}
        </Text>
      )}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#252542',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: error ? '#EF4444' : '#2D2D4A',
        paddingHorizontal: 14,
      }}>
        <TextInput
          placeholderTextColor="#6B7280"
          style={{
            flex: 1,
            color: '#FFFFFF',
            fontSize: 16,
            paddingVertical: 14,
          }}
          {...props}
        />
        {suffix && (
          <Text style={{ color: '#6B7280', fontSize: 14, marginLeft: 8 }}>
            {suffix}
          </Text>
        )}
      </View>
      {error && (
        <Text style={{ color: '#EF4444', fontSize: 12, marginTop: 4 }}>
          {error}
        </Text>
      )}
    </View>
  );
}
