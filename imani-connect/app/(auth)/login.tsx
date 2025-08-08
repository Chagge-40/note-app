import { Link, router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

export default function LoginScreen() {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = async () => {
    await AsyncStorage.setItem('imani:auth', 'true');
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Log In</Text>
      <TextInput style={styles.input} placeholder="Email or Phone" value={emailOrPhone} onChangeText={setEmailOrPhone} />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity style={styles.primaryBtn} onPress={onLogin}>
        <Text style={styles.primaryLabel}>Log In</Text>
      </TouchableOpacity>
      <Text style={styles.footerText}>
        New here? <Link href="/(auth)/signup">Create Account</Link>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 64 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  input: { backgroundColor: '#f3f4f6', padding: 12, borderRadius: 8, marginBottom: 10 },
  primaryBtn: { backgroundColor: '#67a7df', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  primaryLabel: { color: '#fff', fontWeight: '700' },
  footerText: { textAlign: 'center', marginTop: 12, color: '#6b7280' },
});