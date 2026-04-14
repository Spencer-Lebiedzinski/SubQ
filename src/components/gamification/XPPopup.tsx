import React, { useEffect } from 'react';
import { Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';

interface XPPopupProps {
  amount: number;
  reason: string;
  onDone: () => void;
}

export default function XPPopup({ amount, reason, onDone }: XPPopupProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(0.5);

  useEffect(() => {
    opacity.value = withSequence(
      withTiming(1, { duration: 200 }),
      withDelay(1500, withTiming(0, { duration: 500 }))
    );
    translateY.value = withTiming(-60, { duration: 2000 });
    scale.value = withSequence(
      withTiming(1.2, { duration: 200 }),
      withTiming(1, { duration: 100 })
    );

    const timer = setTimeout(onDone, 2200);
    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          top: '40%',
          alignSelf: 'center',
          backgroundColor: '#FFD70022',
          paddingHorizontal: 20,
          paddingVertical: 10,
          borderRadius: 16,
          borderWidth: 1,
          borderColor: '#FFD70044',
          zIndex: 100,
        },
        animatedStyle,
      ]}
    >
      <Text style={{ color: '#FFD700', fontSize: 24, fontWeight: '800', textAlign: 'center' }}>
        +{amount} XP
      </Text>
      <Text style={{ color: '#FFD700', fontSize: 12, textAlign: 'center', opacity: 0.8 }}>
        {reason}
      </Text>
    </Animated.View>
  );
}
