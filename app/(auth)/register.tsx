import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import Button from '@/src/components/ui/Button';
import Input from '@/src/components/ui/Input';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { supabase } from '@/src/services/supabase';
import * as AppleAuthentication from 'expo-apple-authentication';

export default function RegisterScreen() {
  const router = useRouter();
  const signUpWithEmail = useAuthStore((s) => s.signUpWithEmail);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    const { error } = await signUpWithEmail(email, password, name);
    setLoading(false);
    if (error) {
      Alert.alert('Error', error);
    } else {
      router.replace('/(auth)/paywall');
    }
  };

  const handleAppleSignUp = async () => {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      if (credential.identityToken) {
        const { error } = await supabase.auth.signInWithIdToken({
          provider: 'apple',
          token: credential.identityToken,
        });
        if (error) {
          Alert.alert('Error', error.message);
        } else {
          router.replace('/(auth)/paywall');
        }
      }
    } catch (e: any) {
      if (e.code !== 'ERR_REQUEST_CANCELED') {
        Alert.alert('Error', 'Apple Sign-In failed');
      }
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0F0F1A', paddingHorizontal: 24 }}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={{ marginTop: 60, marginBottom: 20 }}
      >
        <FontAwesome name="arrow-left" size={20} color="#9CA3AF" />
      </TouchableOpacity>

      <Text style={{ color: '#FFFFFF', fontSize: 32, fontWeight: '800', marginBottom: 8 }}>
        Create Account
      </Text>
      <Text style={{ color: '#9CA3AF', fontSize: 16, marginBottom: 32 }}>
        Start tracking your research protocols
      </Text>

      {Platform.OS === 'ios' && (
        <>
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_UP}
            buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
            cornerRadius={12}
            style={{ height: 48, marginBottom: 20 }}
            onPress={handleAppleSignUp}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 12 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: '#2D2D4A' }} />
            <Text style={{ color: '#6B7280', fontSize: 13 }}>or</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: '#2D2D4A' }} />
          </View>
        </>
      )}

      <Input
        label="Display Name"
        placeholder="Your name"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />
      <Input
        label="Email"
        placeholder="you@example.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Input
        label="Password"
        placeholder="Min 6 characters"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button
        title="Create Account"
        onPress={handleRegister}
        loading={loading}
        size="lg"
        style={{ marginTop: 8 }}
      />

      <TouchableOpacity
        onPress={() => router.push('/(auth)/login')}
        style={{ marginTop: 24, alignItems: 'center' }}
      >
        <Text style={{ color: '#9CA3AF', fontSize: 14 }}>
          Already have an account?{' '}
          <Text style={{ color: '#4f5ff7', fontWeight: '600' }}>Sign In</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
