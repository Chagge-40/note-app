import { View, Text, StyleSheet, FlatList, TextInput } from 'react-native';
import { useState, useMemo } from 'react';
import { useImaniStore } from '../store/useStore';
import { format } from 'date-fns';

export default function AnnouncementsScreen() {
  const announcements = useImaniStore((s) => s.announcements);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query) return announcements;
    const q = query.toLowerCase();
    return announcements.filter((a) => a.title.toLowerCase().includes(q) || a.details.toLowerCase().includes(q));
  }, [announcements, query]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Announcements</Text>
      <TextInput style={styles.input} placeholder="Search" value={query} onChangeText={setQuery} />
      <FlatList
        data={results}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardMeta}>{format(new Date(item.date), 'MMM d')}</Text>
            <Text style={styles.cardText} numberOfLines={3}>{item.details}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No announcements yet</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  input: { backgroundColor: '#f3f4f6', padding: 12, borderRadius: 8, marginBottom: 10 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginVertical: 6, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  cardTitle: { fontWeight: '700', marginBottom: 4 },
  cardMeta: { color: '#6b7280', marginBottom: 6 },
  cardText: { color: '#374151' },
  empty: { textAlign: 'center', paddingTop: 24, color: '#6b7280' },
});