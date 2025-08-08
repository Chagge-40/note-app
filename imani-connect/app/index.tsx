import { Redirect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export default function Index() {
  const [ready, setReady] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    (async () => {
      setAuthed((await AsyncStorage.getItem('imani:auth')) === 'true');
      setReady(true);
    })();
  }, []);

  if (!ready) return null;
  return <Redirect href={authed ? '/(tabs)/notes' : '/(auth)'} />;
}