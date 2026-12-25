import { useSQLiteContext } from 'expo-sqlite';
import { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { addTodayEntry, CATEGORIES, NOTE_MAX_LENGTH, type Category } from '../database/db';
import { deletePhoto, savePhoto } from '../storage/photos';
import { colors } from '../theme';

interface Props {
  /** URI temporal de la foto elegida; null = cerrado. */
  photo: string | null;
  onClose: () => void;
  onSaved: () => void;
}

/** Paso final del registro: categoría + nota. */
export function EntryComposer({ photo, onClose, onSaved }: Props) {
  const db = useSQLiteContext();
  const [category, setCategory] = useState<Category>('Deporte');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const close = () => {
    setNote('');
    setCategory('Deporte');
    onClose();
  };

  const save = async () => {
    if (!photo || saving) return;
    setSaving(true);
    let photoFile: string | null = null;
    try {
      photoFile = await savePhoto(photo);
      await addTodayEntry(db, { photoFile, note, category });
      setNote('');
      setCategory('Deporte');
      onSaved();
    } catch {
      // Si falla la base de datos, no dejamos una foto huérfana.
      if (photoFile) deletePhoto(photoFile);
      Alert.alert('No se pudo guardar', 'Inténtalo de nuevo.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal visible={photo !== null} animationType="slide" onRequestClose={close}>
      <SafeAreaView style={styles.screen}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            <Pressable accessibilityRole="button" onPress={close} disabled={saving} hitSlop={12}>
              <Text style={styles.cancel}>Cancelar</Text>
            </Pressable>

            {photo && <Image source={{ uri: photo }} style={styles.photo} />}

            <View style={styles.chips}>
              {CATEGORIES.map((item) => {
                const selected = item === category;
                return (
                  <Pressable
                    key={item}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setCategory(item)}
                    style={[styles.chip, selected && styles.chipSelected]}>
                    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{item}</Text>
                  </Pressable>
                );
              })}
            </View>

            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="¿Cuál fue tu 1% de hoy?"
              placeholderTextColor={colors.muted}
              maxLength={NOTE_MAX_LENGTH}
              multiline
              style={styles.input}
            />

            <Pressable
              accessibilityRole="button"
              onPress={save}
              disabled={saving}
              style={[styles.button, saving && styles.disabled]}>
              <Text style={styles.buttonText}>{saving ? 'Guardando…' : 'Guardar'}</Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { padding: 24, gap: 16 },
  cancel: { color: colors.muted, fontSize: 16 },
  photo: { width: '100%', aspectRatio: 4 / 5, borderRadius: 16, backgroundColor: colors.card },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: colors.card,
  },
  chipSelected: { backgroundColor: colors.accent },
  chipText: { color: colors.text },
  chipTextSelected: { color: colors.onAccent, fontWeight: '700' },
  input: {
    backgroundColor: colors.card,
    color: colors.text,
    borderRadius: 16,
    padding: 16,
    minHeight: 88,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
  },
  disabled: { opacity: 0.5 },
  buttonText: { color: colors.onAccent, fontSize: 17, fontWeight: '700' },
});
