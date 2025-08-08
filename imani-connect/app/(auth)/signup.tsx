import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function SignupScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [church, setChurch] = useState('');

  const onCreateAccount = async () => {
    if (!fullName || !email || !password || password !== confirmPassword) {
      Alert.alert('Please fill all fields and ensure passwords match.');
      return;
    }
    const user = { fullName, email, phone, age, church };
    await AsyncStorage.setItem('imani:user', JSON.stringify(user));
    await AsyncStorage.setItem('imani:auth', 'true');
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      <TextInput style={styles.input} placeholder="Full Name" value={fullName} onChangeText={setFullName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      <TextInput style={styles.input} placeholder="Age" value={age} onChangeText={setAge} keyboardType="number-pad" />
      <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <TextInput style={styles.input} placeholder="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />
      <TextInput style={styles.input} placeholder="Church" value={church} onChangeText={setChurch} />
      <TouchableOpacity style={styles.primaryBtn} onPress={onCreateAccount}>
        <Text style={styles.primaryLabel}>Create Account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 64 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12, textAlign: 'center' },
  input: { backgroundColor: '#f3f4f6', padding: 12, borderRadius: 8, marginBottom: 10 },
  primaryBtn: { backgroundColor: '#67a7df', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  primaryLabel: { color: '#fff', fontWeight: '700' },
});