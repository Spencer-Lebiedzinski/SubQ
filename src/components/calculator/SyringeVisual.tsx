import React from 'react';
import { View, Text } from 'react-native';

interface SyringeVisualProps {
  unitsPerDose: number;
  totalUnits?: number;
}

export default function SyringeVisual({ unitsPerDose, totalUnits = 100 }: SyringeVisualProps) {
  const fillPercent = Math.min(100, (unitsPerDose / totalUnits) * 100);
  const majorTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  return (
    <View style={{ alignItems: 'center', paddingVertical: 16 }}>
      {/* Syringe body */}
      <View style={{
        width: 60,
        height: 280,
        backgroundColor: '#252542',
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#2D2D4A',
        overflow: 'hidden',
        position: 'relative',
      }}>
        {/* Fill level */}
        <View style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: `${fillPercent}%`,
          backgroundColor: '#4f5ff722',
          borderTopWidth: 2,
          borderTopColor: '#4f5ff7',
        }} />

        {/* Tick marks */}
        {majorTicks.map((tick) => {
          const bottom = (tick / 100) * 100;
          const isTarget = Math.abs(tick - unitsPerDose) < 5;
          return (
            <View
              key={tick}
              style={{
                position: 'absolute',
                bottom: `${bottom}%`,
                left: 0,
                right: 0,
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <View style={{
                width: tick % 50 === 0 ? 20 : 12,
                height: 1,
                backgroundColor: isTarget ? '#4f5ff7' : '#2D2D4A',
              }} />
            </View>
          );
        })}

        {/* Dose marker */}
        {unitsPerDose > 0 && unitsPerDose <= 100 && (
          <View style={{
            position: 'absolute',
            bottom: `${fillPercent}%`,
            right: -8,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <View style={{
              width: 0,
              height: 0,
              borderTopWidth: 6,
              borderBottomWidth: 6,
              borderRightWidth: 8,
              borderTopColor: 'transparent',
              borderBottomColor: 'transparent',
              borderRightColor: '#4f5ff7',
            }} />
            <View style={{
              backgroundColor: '#4f5ff7',
              paddingHorizontal: 8,
              paddingVertical: 3,
              borderRadius: 6,
              marginLeft: 2,
            }}>
              <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '700' }}>
                {unitsPerDose.toFixed(1)}u
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Needle */}
      <View style={{
        width: 4,
        height: 30,
        backgroundColor: '#9CA3AF',
        borderBottomLeftRadius: 2,
        borderBottomRightRadius: 2,
      }} />

      {/* Labels */}
      <View style={{ flexDirection: 'row', gap: 16, marginTop: 12 }}>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ color: '#4f5ff7', fontSize: 20, fontWeight: '800' }}>
            {unitsPerDose.toFixed(1)}
          </Text>
          <Text style={{ color: '#6B7280', fontSize: 11 }}>units/dose</Text>
        </View>
      </View>
    </View>
  );
}
