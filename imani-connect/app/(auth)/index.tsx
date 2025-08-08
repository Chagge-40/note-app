import { Link, router } from 'expo-router';
import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Imani Connect</Text>
        <Text style={styles.subtitle}>Keep Notes, View Church & Public Announcements</Text>
      </View>
      <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/(auth)/signup')}>
        <Text style={styles.primaryLabel}>Get Started</Text>
      </TouchableOpacity>
      <Text style={styles.footerText}>
        Already have an account? <Link href="/(auth)/login">Log In</Link>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  hero: { alignItems: 'center', marginBottom: 32 },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#6b7280', textAlign: 'center' },
  primaryBtn: { backgroundColor: '#67a7df', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 12 },
  primaryLabel: { color: '#fff', fontWeight: '700' },
  footerText: { textAlign: 'center', marginTop: 12, color: '#6b7280' },
});