import { Link } from 'expo-router';
import { useImaniStore } from '../store/useStore';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function NotesScreen() {
  const notes = useImaniStore((s) => s.notes);
  const [tab, setTab] = useState<'church' | 'public'>('church');

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Notes</Text>
        <Link href="/(tabs)/post?type=note" asChild>
          <TouchableOpacity><Text style={styles.link}>Add Note</Text></TouchableOpacity>
        </Link>
      </View>
      <View style={styles.tabs}>
        <TouchableOpacity style={[styles.tab, tab==='church' && styles.tabActive]} onPress={() => setTab('church')}>
          <Text style={[styles.tabLabel, tab==='church' && styles.tabLabelActive]}>My Church</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, tab==='public' && styles.tabActive]} onPress={() => setTab('public')}>
          <Text style={[styles.tabLabel, tab==='public' && styles.tabLabelActive]}>Public</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={notes}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardText} numberOfLines={2}>{item.details}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No notes yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  link: { color: '#2563eb', fontWeight: '600' },
  tabs: { flexDirection: 'row', backgroundColor: '#e5e7eb', borderRadius: 10, padding: 4, marginBottom: 8 },
  tab: { flex: 1, paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  tabActive: { backgroundColor: '#fff' },
  tabLabel: { color: '#6b7280' },
  tabLabelActive: { color: '#111827', fontWeight: '600' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginVertical: 6, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  cardTitle: { fontWeight: '700', marginBottom: 4 },
  cardText: { color: '#6b7280' },
  empty: { textAlign: 'center', paddingTop: 24, color: '#6b7280' },
});