import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

const SERVICES = [
  { id: 'netflix', name: 'Netflix', icon: 'play-circle' },
  { id: 'prime', name: 'Prime Video', icon: 'amazon' },
  { id: 'disney', name: 'Disney+', icon: 'plus' },
];

export default function ServicesScreen() {
  const [selected, setSelected] = useState(['netflix']);

  const toggle = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: 'Streaming Services' }} />
      <View style={styles.padding}>
        <Text style={styles.description}>Select the services you currently subscribe to. We'll use this to find movies everyone can watch.</Text>
        {SERVICES.map(s => {
          const isActive = selected.includes(s.id);
          return (
            <TouchableOpacity key={s.id} style={styles.card} onPress={() => toggle(s.id)}>
              <View style={styles.row}>
                <FontAwesome name={s.icon as any} size={20} color={isActive ? "#3b82f6" : "#888"} />
                <Text style={[styles.name, isActive && styles.activeText]}>{s.name}</Text>
              </View>
              <FontAwesome name={isActive ? "check-square" : "square-o"} size={20} color={isActive ? "#4ade80" : "#444"} />
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  padding: { padding: 20, backgroundColor: 'transparent' },
  description: { color: '#888', marginBottom: 25, lineHeight: 20 },
  card: { flexDirection: 'row', justifyContent: 'space-between', padding: 18, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(128,128,128,0.2)', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' },
  name: { marginLeft: 15, fontSize: 16, color: '#888' },
  activeText: { color: '#fff', fontWeight: 'bold' }
});