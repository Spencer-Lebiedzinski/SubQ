import React from 'react';
import { View, Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import Card from '../ui/Card';
import { ReconstitutionResult } from '../../lib/types';

interface ResultCardProps {
  result: ReconstitutionResult;
  peptideName?: string;
  vialMg: number;
  bacWaterMl: number;
  desiredDoseMcg: number;
}

export default function ResultCard({ result, peptideName, vialMg, bacWaterMl, desiredDoseMcg }: ResultCardProps) {
  const rows = [
    { label: 'Concentration', value: `${result.concentration_mcg_per_unit.toFixed(1)} mcg/unit`, icon: 'tint' },
    { label: 'Draw per dose', value: `${result.units_per_dose.toFixed(1)} units`, icon: 'eyedropper' },
    { label: 'Volume per dose', value: `${result.volume_per_dose_ml.toFixed(3)} mL`, icon: 'flask' },
    { label: 'Total doses', value: `${result.total_doses} doses`, icon: 'cubes' },
  ];

  return (
    <Card variant="bordered" style={{ marginTop: 16 }}>
      {peptideName && (
        <Text style={{ color: '#4f5ff7', fontSize: 13, fontWeight: '600', marginBottom: 4 }}>
          {peptideName}
        </Text>
      )}
      <Text style={{ color: '#6B7280', fontSize: 12, marginBottom: 12 }}>
        {vialMg}mg + {bacWaterMl}mL BAC water = {desiredDoseMcg}mcg/dose
      </Text>

      {rows.map((row, i) => (
        <View
          key={row.label}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 10,
            borderTopWidth: i > 0 ? 1 : 0,
            borderTopColor: '#2D2D4A',
          }}
        >
          <FontAwesome name={row.icon as any} size={14} color="#4f5ff7" style={{ width: 24 }} />
          <Text style={{ color: '#9CA3AF', fontSize: 14, flex: 1 }}>{row.label}</Text>
          <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700' }}>{row.value}</Text>
        </View>
      ))}
    </Card>
  );
}
