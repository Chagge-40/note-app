import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Switch } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useImaniStore } from '../store/useStore';
import { nanoid } from 'nanoid/non-secure';
import { formatISO } from 'date-fns';

export default function PostScreen() {
  const { type } = useLocalSearchParams<{ type?: string }>();
  const router = useRouter();
  const addNote = useImaniStore((s) => s.addNote);
  const addAnnouncement = useImaniStore((s) => s.addAnnouncement);

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [imageUri, setImageUri] = useState<string | undefined>();
  const [isPublic, setIsPublic] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.8 });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const onSubmit = () => {
    if ((type ?? 'note') === 'note') {
      addNote({ id: nanoid(), title, details, imageUri, visibility: isPublic ? 'public' : 'followers', createdAt: formatISO(new Date()) });
      router.replace('/(tabs)/notes');
    } else {
      addAnnouncement({ id: nanoid(), title, details, imageUri, visibility: isPublic ? 'public' : 'followers', date: formatISO(new Date()) });
      router.replace('/(tabs)/announcements');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{(type ?? 'note') === 'note' ? 'Add Note' : 'Post Announcement'}</Text>
      <TextInput style={styles.input} placeholder={(type ?? 'note') === 'note' ? 'Add Note' : 'Title'} value={title} onChangeText={setTitle} />
      <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
        <Text style={styles.imageBtnLabel}>{imageUri ? 'Change Image' : 'Image (Optional)'}</Text>
      </TouchableOpacity>
      <TextInput
        style={[styles.input, { height: 150 }]} multiline placeholder="Details" value={details} onChangeText={setDetails}
      />
      <View style={styles.row}>
        <Text style={styles.rowLabel}>Target</Text>
        <View style={styles.rowRight}>
          <Text style={{ marginRight: 8 }}>Followers Only</Text>
          <Switch value={isPublic} onValueChange={setIsPublic} />
          <Text style={{ marginLeft: 8 }}>Public</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.primaryBtn} onPress={onSubmit}>
        <Text style={styles.primaryLabel}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  input: { backgroundColor: '#f3f4f6', padding: 12, borderRadius: 8, marginBottom: 10 },
  imageBtn: { backgroundColor: '#e5e7eb', borderRadius: 10, paddingVertical: 12, alignItems: 'center', marginBottom: 10 },
  imageBtnLabel: { color: '#374151' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 10 },
  rowLabel: { fontWeight: '600' },
  rowRight: { flexDirection: 'row', alignItems: 'center' },
  primaryBtn: { backgroundColor: '#67a7df', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  primaryLabel: { color: '#fff', fontWeight: '700' },
});