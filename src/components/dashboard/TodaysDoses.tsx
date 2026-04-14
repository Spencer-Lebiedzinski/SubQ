import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Card from '../ui/Card';
import { Protocol, DoseLog } from '../../lib/types';
import { format } from 'date-fns';

interface TodaysDosesProps {
  protocols: Protocol[];
  todaysDoses: DoseLog[];
  onLogDose: (protocol: Protocol) => void;
}

export default function TodaysDoses({ protocols, todaysDoses, onLogDose }: TodaysDosesProps) {
  const loggedProtocolIds = new Set(todaysDoses.map((d) => d.protocol_id));

  if (protocols.length === 0) {
    return (
      <Card>
        <View style={{ alignItems: 'center', paddingVertical: 20 }}>
          <FontAwesome name="plus-circle" size={40} color="#2D2D4A" />
          <Text style={{ color: '#6B7280', fontSize: 14, marginTop: 12 }}>
            No active protocols yet
          </Text>
          <Text style={{ color: '#4f5ff7', fontSize: 13, marginTop: 4 }}>
            Add your first protocol in the Track tab
          </Text>
        </View>
      </Card>
    );
  }

  return (
    <View style={{ gap: 8 }}>
      <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700' }}>
        Today's Doses
      </Text>
      {protocols.map((protocol) => {
        const isDone = loggedProtocolIds.has(protocol.id);
        return (
          <TouchableOpacity
            key={protocol.id}
            onPress={() => !isDone && onLogDose(protocol)}
            activeOpacity={isDone ? 1 : 0.7}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: '#1A1A2E',
              borderRadius: 12,
              padding: 14,
              gap: 12,
              borderWidth: 1,
              borderColor: isDone ? '#22C55E33' : '#2D2D4A',
            }}
          >
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: isDone ? '#22C55E22' : '#252542',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {isDone ? (
                <FontAwesome name="check" size={18} color="#22C55E" />
              ) : (
                <FontAwesome name="eyedropper" size={16} color="#4f5ff7" />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '600' }}>
                {protocol.name}
              </Text>
              <Text style={{ color: '#6B7280', fontSize: 12 }}>
                {protocol.dose_mcg}mcg at {protocol.time_of_day}
              </Text>
            </View>
            {!isDone && (
              <View style={{
                backgroundColor: '#4f5ff7',
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 8,
              }}>
                <Text style={{ color: '#FFFFFF', fontSize: 13, fontWeight: '600' }}>
                  Log
                </Text>
              </View>
            )}
            {isDone && (
              <Text style={{ color: '#22C55E', fontSize: 12, fontWeight: '500' }}>
                Done
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
