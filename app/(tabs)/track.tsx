import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import Card from '@/src/components/ui/Card';
import Button from '@/src/components/ui/Button';
import Badge from '@/src/components/ui/Badge';
import { useAuthStore } from '@/src/stores/useAuthStore';
import { useProtocolStore } from '@/src/stores/useProtocolStore';
import { useDoseStore } from '@/src/stores/useDoseStore';
import { FREQUENCY_LABELS, INJECTION_SITE_LABELS, Protocol, DoseLog } from '@/src/lib/types';
import { format, parseISO } from 'date-fns';

export default function TrackScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const protocols = useProtocolStore((s) => s.protocols);
  const fetchProtocols = useProtocolStore((s) => s.fetchProtocols);
  const doses = useDoseStore((s) => s.doses);
  const fetchDoses = useDoseStore((s) => s.fetchDoses);
  const [tab, setTab] = useState<'protocols' | 'history'>('protocols');

  useEffect(() => {
    if (user?.id) {
      fetchProtocols(user.id);
      fetchDoses(user.id);
    }
  }, [user?.id]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0F0F1A' }}>
      {/* Header */}
      <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 }}>
        <Text style={{ color: '#FFFFFF', fontSize: 28, fontWeight: '800' }}>Track</Text>
      </View>

      {/* Tab Switcher */}
      <View style={{ flexDirection: 'row', paddingHorizontal: 20, gap: 8, marginBottom: 16 }}>
        {(['protocols', 'history'] as const).map((t) => (
          <TouchableOpacity
            key={t}
            onPress={() => setTab(t)}
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: 10,
              backgroundColor: tab === t ? '#4f5ff7' : '#1A1A2E',
              alignItems: 'center',
            }}
          >
            <Text style={{
              color: tab === t ? '#FFFFFF' : '#6B7280',
              fontSize: 14,
              fontWeight: '600',
              textTransform: 'capitalize',
            }}>
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'protocols' ? (
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingTop: 0, paddingBottom: 100 }}>
          {protocols.length === 0 ? (
            <Card style={{ alignItems: 'center', paddingVertical: 40 }}>
              <FontAwesome name="flask" size={48} color="#2D2D4A" />
              <Text style={{ color: '#6B7280', fontSize: 16, marginTop: 16, marginBottom: 16 }}>
                No active protocols
              </Text>
              <Button
                title="Add Protocol"
                onPress={() => router.push('/(modals)/add-protocol')}
              />
            </Card>
          ) : (
            <View style={{ gap: 12 }}>
              {protocols.map((protocol) => (
                <ProtocolCard key={protocol.id} protocol={protocol} router={router} />
              ))}
              <Button
                title="Add Protocol"
                onPress={() => router.push('/(modals)/add-protocol')}
                variant="secondary"
                icon={<FontAwesome name="plus" size={14} color="#FFFFFF" />}
              />
            </View>
          )}
        </ScrollView>
      ) : (
        <FlatList
          data={doses}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 20, paddingTop: 0, paddingBottom: 100 }}
          ListEmptyComponent={
            <Card style={{ alignItems: 'center', paddingVertical: 40 }}>
              <FontAwesome name="history" size={48} color="#2D2D4A" />
              <Text style={{ color: '#6B7280', fontSize: 16, marginTop: 16 }}>
                No dose history yet
              </Text>
            </Card>
          }
          renderItem={({ item }) => <DoseLogItem dose={item} />}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        />
      )}

      {/* FAB */}
      <TouchableOpacity
        onPress={() => router.push('/(modals)/add-protocol')}
        style={{
          position: 'absolute',
          bottom: 24,
          right: 20,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: '#4f5ff7',
          alignItems: 'center',
          justifyContent: 'center',
          elevation: 8,
          shadowColor: '#4f5ff7',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
        }}
      >
        <FontAwesome name="plus" size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function ProtocolCard({ protocol, router }: { protocol: Protocol; router: any }) {
  return (
    <Card variant="bordered">
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '700' }}>
            {protocol.name}
          </Text>
          {protocol.peptide && (
            <Badge label={protocol.peptide.category} style={{ marginTop: 4 }} />
          )}
        </View>
        <TouchableOpacity
          onPress={() => router.push({
            pathname: '/(modals)/log-dose',
            params: { protocolId: protocol.id, protocolName: protocol.name, doseMcg: protocol.dose_mcg.toString() },
          })}
          style={{
            backgroundColor: '#4f5ff7',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>Log Dose</Text>
        </TouchableOpacity>
      </View>

      <View style={{ gap: 6, marginTop: 4 }}>
        <DetailRow icon="eyedropper" label="Dose" value={`${protocol.dose_mcg} mcg`} />
        <DetailRow icon="clock-o" label="Schedule" value={`${FREQUENCY_LABELS[protocol.frequency]} at ${protocol.time_of_day}`} />
        <DetailRow icon="calendar" label="Started" value={format(parseISO(protocol.start_date), 'MMM d, yyyy')} />
        {protocol.vial_mg > 0 && (
          <DetailRow icon="flask" label="Vial" value={`${protocol.vial_mg}mg in ${protocol.bac_water_ml}mL`} />
        )}
      </View>
    </Card>
  );
}

function DetailRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <FontAwesome name={icon as any} size={12} color="#6B7280" style={{ width: 16 }} />
      <Text style={{ color: '#6B7280', fontSize: 12, width: 60 }}>{label}</Text>
      <Text style={{ color: '#9CA3AF', fontSize: 13 }}>{value}</Text>
    </View>
  );
}

function DoseLogItem({ dose }: { dose: DoseLog }) {
  return (
    <View style={{
      backgroundColor: '#1A1A2E',
      borderRadius: 12,
      padding: 14,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    }}>
      <View style={{
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#22C55E22',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <FontAwesome name="check" size={14} color="#22C55E" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>
          {dose.protocol?.name || 'Dose'}
        </Text>
        <Text style={{ color: '#6B7280', fontSize: 12 }}>
          {dose.dose_mcg}mcg - {INJECTION_SITE_LABELS[dose.injection_site]}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{ color: '#9CA3AF', fontSize: 12 }}>
          {format(parseISO(dose.logged_at), 'h:mm a')}
        </Text>
        <Text style={{ color: '#6B7280', fontSize: 11 }}>
          {format(parseISO(dose.logged_at), 'MMM d')}
        </Text>
        {dose.xp_earned > 0 && (
          <Text style={{ color: '#FFD700', fontSize: 11, fontWeight: '600' }}>
            +{dose.xp_earned} XP
          </Text>
        )}
      </View>
    </View>
  );
}
