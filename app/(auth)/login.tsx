import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import Button from '@/src/components/ui/Button';
import Input from '@/src/components/ui/Input';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { supabase } from '@/src/services/supabase';
import * as AppleAuthentication from 'expo-apple-authentication';

export default function LoginScreen() {
  const router = useRouter();
  const signInWithEmail = useAuthStore((s) => s.signInWithEmail);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async () => {
    if (!email || !password) return;
    setLoading(true);
    const { error } = await signInWithEmail(email, password);
    setLoading(false);
    if (error) Alert.alert('Error', error);
  };

  const handleAppleLogin = async () => {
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
        if (error) Alert.alert('Error', error.message);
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
        Welcome back
      </Text>
      <Text style={{ color: '#9CA3AF', fontSize: 16, marginBottom: 32 }}>
        Sign in to continue your protocol
      </Text>

      {Platform.OS === 'ios' && (
        <>
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
            buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
            cornerRadius={12}
            style={{ height: 48, marginBottom: 20 }}
            onPress={handleAppleLogin}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 12 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: '#2D2D4A' }} />
            <Text style={{ color: '#6B7280', fontSize: 13 }}>or</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: '#2D2D4A' }} />
          </View>
        </>
      )}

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
        placeholder="Your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button
        title="Sign In"
        onPress={handleEmailLogin}
        loading={loading}
        size="lg"
        style={{ marginTop: 8 }}
      />

      <TouchableOpacity
        onPress={() => router.push('/(auth)/register')}
        style={{ marginTop: 24, alignItems: 'center' }}
      >
        <Text style={{ color: '#9CA3AF', fontSize: 14 }}>
          Don't have an account?{' '}
          <Text style={{ color: '#4f5ff7', fontWeight: '600' }}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
}
