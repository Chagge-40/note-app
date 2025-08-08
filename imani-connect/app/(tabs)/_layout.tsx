import { Tabs, Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';

export default function TabsLayout() {
  const [ready, setReady] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    (async () => {
      const authed = (await AsyncStorage.getItem('imani:auth')) === 'true';
      setIsAuthed(authed);
      setReady(true);
    })();
  }, []);

  if (!ready) return null;
  if (!isAuthed) return <Redirect href="/(auth)" />;

  return (
    <Tabs screenOptions={{ headerTitleAlign: 'center' }}>
      <Tabs.Screen name="notes" options={{ title: 'Notes', tabBarIcon: ({ color, size }) => (<MaterialIcons name="notes" color={color} size={size} />) }} />
      <Tabs.Screen name="announcements" options={{ title: 'Announcements', tabBarIcon: ({ color, size }) => (<MaterialIcons name="campaign" color={color} size={size} />) }} />
      <Tabs.Screen name="post" options={{ title: 'Post', tabBarIcon: ({ color, size }) => (<MaterialIcons name="post-add" color={color} size={size} />) }} />
    </Tabs>
  );
}