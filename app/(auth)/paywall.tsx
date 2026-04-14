import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import Button from '@/src/components/ui/Button';
import { getOfferings, purchasePackage, restorePurchases } from '@/src/services/revenuecat';

interface PlanOption {
  id: string;
  title: string;
  price: string;
  period: string;
  badge?: string;
  pkg?: any;
}

export default function PaywallScreen() {
  const router = useRouter();
  const [plans, setPlans] = useState<PlanOption[]>([
    { id: 'monthly', title: 'Monthly', price: '$6.99', period: '/month' },
    { id: 'annual', title: 'Annual', price: '$49.99', period: '/year', badge: 'SAVE 40%' },
    { id: 'lifetime', title: 'Lifetime', price: '$99.99', period: 'one-time' },
  ]);
  const [selectedPlan, setSelectedPlan] = useState('annual');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadOfferings();
  }, []);

  const loadOfferings = async () => {
    const offering = await getOfferings();
    if (offering?.availablePackages) {
      const mapped = offering.availablePackages.map((pkg) => ({
        id: pkg.identifier,
        title: pkg.product.title,
        price: pkg.product.priceString,
        period: pkg.packageType === 'MONTHLY' ? '/month' :
                pkg.packageType === 'ANNUAL' ? '/year' : 'one-time',
        badge: pkg.packageType === 'ANNUAL' ? 'SAVE 40%' : undefined,
        pkg,
      }));
      if (mapped.length > 0) setPlans(mapped);
    }
  };

  const handlePurchase = async () => {
    const plan = plans.find((p) => p.id === selectedPlan);
    if (!plan?.pkg) {
      // Demo mode - go to tabs
      router.replace('/(tabs)');
      return;
    }
    setLoading(true);
    const success = await purchasePackage(plan.pkg);
    setLoading(false);
    if (success) {
      router.replace('/(tabs)');
    }
  };

  const handleRestore = async () => {
    setLoading(true);
    const success = await restorePurchases();
    setLoading(false);
    if (success) {
      Alert.alert('Restored', 'Your subscription has been restored!');
      router.replace('/(tabs)');
    } else {
      Alert.alert('No Purchases', 'No previous purchases found.');
    }
  };

  const features = [
    { icon: 'camera', text: 'VialVision Vial Scanner' },
    { icon: 'list', text: 'Unlimited Active Protocols' },
    { icon: 'bar-chart', text: 'Full Cycle Analytics' },
    { icon: 'trophy', text: 'Complete Gamification System' },
    { icon: 'download', text: 'Export Dose Logs' },
    { icon: 'fire', text: 'Streak Freeze (1x/week)' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#0F0F1A' }} contentContainerStyle={{ paddingBottom: 48 }}>
      {/* Header */}
      <View style={{ alignItems: 'center', paddingTop: 60, paddingBottom: 24, paddingHorizontal: 24 }}>
        <View style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: '#4f5ff722',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
        }}>
          <FontAwesome name="rocket" size={36} color="#4f5ff7" />
        </View>
        <Text style={{ color: '#FFFFFF', fontSize: 28, fontWeight: '800', textAlign: 'center' }}>
          Unlock SubQ Pro
        </Text>
        <Text style={{ color: '#9CA3AF', fontSize: 15, textAlign: 'center', marginTop: 8, lineHeight: 22 }}>
          Get the full experience with VialVision, unlimited protocols, and more.
        </Text>
      </View>

      {/* Features */}
      <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
        {features.map((f) => (
          <View key={f.text} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <View style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: '#22C55E22',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <FontAwesome name="check" size={14} color="#22C55E" />
            </View>
            <Text style={{ color: '#FFFFFF', fontSize: 15 }}>{f.text}</Text>
          </View>
        ))}
      </View>

      {/* Plans */}
      <View style={{ paddingHorizontal: 24, gap: 10, marginBottom: 24 }}>
        {plans.map((plan) => (
          <TouchableOpacity
            key={plan.id}
            onPress={() => setSelectedPlan(plan.id)}
            activeOpacity={0.7}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: selectedPlan === plan.id ? '#4f5ff711' : '#1A1A2E',
              borderRadius: 14,
              padding: 16,
              borderWidth: 2,
              borderColor: selectedPlan === plan.id ? '#4f5ff7' : '#2D2D4A',
            }}
          >
            <View style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              borderWidth: 2,
              borderColor: selectedPlan === plan.id ? '#4f5ff7' : '#6B7280',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}>
              {selectedPlan === plan.id && (
                <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#4f5ff7' }} />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700' }}>
                  {plan.title}
                </Text>
                {plan.badge && (
                  <View style={{ backgroundColor: '#22C55E22', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 }}>
                    <Text style={{ color: '#22C55E', fontSize: 11, fontWeight: '700' }}>
                      {plan.badge}
                    </Text>
                  </View>
                )}
              </View>
            </View>
            <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '800' }}>
              {plan.price}
            </Text>
            <Text style={{ color: '#6B7280', fontSize: 12, marginLeft: 2 }}>
              {plan.period}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CTA */}
      <View style={{ paddingHorizontal: 24, gap: 12 }}>
        <Button
          title="Start 7-Day Free Trial"
          onPress={handlePurchase}
          loading={loading}
          size="lg"
        />
        <Text style={{ color: '#6B7280', fontSize: 11, textAlign: 'center' }}>
          Cancel anytime. No charge during free trial.
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 20, marginTop: 8 }}>
          <TouchableOpacity onPress={handleRestore}>
            <Text style={{ color: '#9CA3AF', fontSize: 13 }}>Restore Purchases</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
            <Text style={{ color: '#6B7280', fontSize: 13 }}>Continue Free</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
