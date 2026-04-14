import React, { useState } from 'react';
import { View, Text, Dimensions, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import Button from '@/src/components/ui/Button';

const { width } = Dimensions.get('window');

const slides = [
  {
    icon: 'eyedropper' as const,
    color: '#4f5ff7',
    title: 'Track Every Dose',
    description: 'Log injections, track cycles, and never miss a dose with smart reminders.',
  },
  {
    icon: 'calculator' as const,
    color: '#22C55E',
    title: 'Easy Reconstitution',
    description: 'Calculate exactly how much to draw. Scan your vial with VialVision for instant setup.',
  },
  {
    icon: 'trophy' as const,
    color: '#FFD700',
    title: 'Level Up Your Protocol',
    description: 'Earn XP, maintain streaks, and unlock achievements. Make consistency a game.',
  },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <View style={{ flex: 1, backgroundColor: '#0F0F1A' }}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          setActiveSlide(Math.round(e.nativeEvent.contentOffset.x / width));
        }}
        style={{ flex: 1 }}
      >
        {slides.map((slide, index) => (
          <View key={index} style={{ width, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 }}>
            <View style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: `${slide.color}15`,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 32,
            }}>
              <FontAwesome name={slide.icon} size={48} color={slide.color} />
            </View>
            <Text style={{
              color: '#FFFFFF',
              fontSize: 28,
              fontWeight: '800',
              textAlign: 'center',
              marginBottom: 12,
            }}>
              {slide.title}
            </Text>
            <Text style={{
              color: '#9CA3AF',
              fontSize: 16,
              textAlign: 'center',
              lineHeight: 24,
            }}>
              {slide.description}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Dots */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={{
              width: i === activeSlide ? 24 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: i === activeSlide ? '#4f5ff7' : '#2D2D4A',
            }}
          />
        ))}
      </View>

      {/* Buttons */}
      <View style={{ paddingHorizontal: 24, paddingBottom: 48, gap: 12 }}>
        <Button
          title="Get Started"
          onPress={() => router.push('/(auth)/register')}
          size="lg"
        />
        <Button
          title="I already have an account"
          onPress={() => router.push('/(auth)/login')}
          variant="ghost"
          size="lg"
        />
      </View>
    </View>
  );
}
