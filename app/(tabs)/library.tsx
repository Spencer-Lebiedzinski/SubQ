import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import Card from '@/src/components/ui/Card';
import Badge from '@/src/components/ui/Badge';
import peptidesData from '@/src/data/peptides.json';
import { Peptide, PeptideCategory } from '@/src/lib/types';

const categories: { label: string; value: PeptideCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Healing', value: 'healing' },
  { label: 'Weight Loss', value: 'weight_loss' },
  { label: 'Growth', value: 'growth' },
  { label: 'Anti-Aging', value: 'anti_aging' },
  { label: 'Cognitive', value: 'cognitive' },
  { label: 'Immune', value: 'immune' },
  { label: 'Tanning', value: 'tanning' },
];

export default function LibraryScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PeptideCategory | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return (peptidesData as Peptide[]).filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0F0F1A' }}>
      {/* Header */}
      <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 }}>
        <Text style={{ color: '#FFFFFF', fontSize: 28, fontWeight: '800' }}>Library</Text>
        <Text style={{ color: '#6B7280', fontSize: 14 }}>{peptidesData.length} peptides</Text>
      </View>

      {/* Search */}
      <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#1A1A2E',
          borderRadius: 12,
          paddingHorizontal: 14,
          borderWidth: 1,
          borderColor: '#2D2D4A',
        }}>
          <FontAwesome name="search" size={14} color="#6B7280" />
          <TextInput
            placeholder="Search peptides..."
            placeholderTextColor="#6B7280"
            value={search}
            onChangeText={setSearch}
            style={{ flex: 1, color: '#FFFFFF', fontSize: 15, paddingVertical: 12, marginLeft: 10 }}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <FontAwesome name="times" size={14} color="#6B7280" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category Filter */}
      <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item.value}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelectedCategory(item.value)}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 8,
                backgroundColor: selectedCategory === item.value ? '#4f5ff7' : '#1A1A2E',
                marginRight: 8,
              }}
            >
              <Text style={{
                color: selectedCategory === item.value ? '#FFFFFF' : '#6B7280',
                fontSize: 13,
                fontWeight: '600',
              }}>
                {item.label}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Peptide List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, paddingTop: 0, paddingBottom: 100 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', paddingVertical: 40 }}>
            <FontAwesome name="search" size={32} color="#2D2D4A" />
            <Text style={{ color: '#6B7280', fontSize: 14, marginTop: 12 }}>No peptides found</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => setExpandedId(expandedId === item.id ? null : item.id)}
            activeOpacity={0.7}
          >
            <Card variant="bordered">
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '700' }}>{item.name}</Text>
                  <Badge label={item.category} style={{ marginTop: 6 }} />
                </View>
                <FontAwesome
                  name={expandedId === item.id ? 'chevron-up' : 'chevron-down'}
                  size={12}
                  color="#6B7280"
                />
              </View>

              <Text style={{ color: '#9CA3AF', fontSize: 13, marginTop: 8, lineHeight: 20 }}>
                {item.description}
              </Text>

              {expandedId === item.id && (
                <View style={{ marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#2D2D4A', gap: 8 }}>
                  <InfoRow label="Typical Dose" value={item.typical_dose_mcg >= 1000 ? `${item.typical_dose_mcg / 1000}mg` : `${item.typical_dose_mcg}mcg`} />
                  <InfoRow label="Half-Life" value={item.half_life_hours >= 24 ? `${item.half_life_hours / 24} days` : `${item.half_life_hours} hours`} />
                  <InfoRow label="Storage" value={item.storage_notes} />
                </View>
              )}
            </Card>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      <Text style={{ color: '#6B7280', fontSize: 12, width: 80 }}>{label}</Text>
      <Text style={{ color: '#FFFFFF', fontSize: 12, flex: 1 }}>{value}</Text>
    </View>
  );
}
