import * as ImagePicker from 'expo-image-picker';
import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';
import { Alert, AppState, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EntryComposer } from '../../components/EntryComposer';
import { getTodayStatus, type TodayStatus } from '../../database/db';
import { photoUri } from '../../storage/photos';
import { colors } from '../../theme';

export default function TodayScreen() {
  const db = useSQLiteContext();
  const [status, setStatus] = useState<TodayStatus | null>(null);
  const [draftUri, setDraftUri] = useState<string | null>(null);

  const refresh = useCallback(() => {
    getTodayStatus(db)
      .then(setStatus)
      .catch(() => Alert.alert('Error', 'No se pudo leer tu diario.'));
  }, [db]);

  useFocusEffect(refresh);

  useEffect(() => {
    // Al volver a la app puede haber cambiado el día.
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });
    return () => subscription.remove();
  }, [refresh]);

  const handleResult = useCallback((result: ImagePicker.ImagePickerResult) => {
    if (!result.canceled) setDraftUri(result.assets[0].uri);
  }, []);

  useEffect(() => {
    // Android puede cerrar la app mientras la cámara está abierta: recupera esa foto.
    ImagePicker.getPendingResultAsync().then((result) => {
      if (result && 'canceled' in result) handleResult(result);
    });
  }, [handleResult]);

  const pickPhoto = async (source: 'camera' | 'library') => {
    const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.7 };
    try {
      if (source === 'camera') {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) {
          Alert.alert('Sin acceso a la cámara', 'Actívalo en los ajustes del teléfono.');
          return;
        }
        handleResult(await ImagePicker.launchCameraAsync(options));
      } else {
        handleResult(await ImagePicker.launchImageLibraryAsync(options));
      }
    } catch {
      Alert.alert('Error', 'No se pudo abrir la cámara o la galería.');
    }
  };

  const register = () =>
    Alert.alert('Tu 1% de hoy', undefined, [
      { text: 'Tomar foto', onPress: () => pickPhoto('camera') },
      { text: 'Elegir de la galería', onPress: () => pickPhoto('library') },
      { text: 'Cancelar', style: 'cancel' },
    ], { cancelable: true });

  if (!status) return <View style={styles.screen} />;

  const { streak, todayEntry } = status;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Text style={styles.brand}>1%</Text>

      <View style={styles.center}>
        <Text style={styles.streak}>{streak}</Text>
        <Text style={styles.streakLabel}>{streak === 1 ? 'día de racha' : 'días de racha'}</Text>

        <View style={[styles.pill, todayEntry && styles.pillDone]}>
          <Text style={[styles.pillText, todayEntry && styles.pillTextDone]}>
            {todayEntry ? '✓ Completado hoy' : 'Pendiente'}
          </Text>
        </View>
      </View>

      {todayEntry ? (
        <View style={styles.card}>
          <Image source={{ uri: photoUri(todayEntry.photoFile) }} style={styles.thumbnail} />
          <View style={styles.cardText}>
            <Text style={styles.category}>{todayEntry.category}</Text>
            <Text style={styles.note} numberOfLines={3}>
              {todayEntry.note || 'Sin nota'}
            </Text>
          </View>
        </View>
      ) : (
        <Pressable
          accessibilityRole="button"
          onPress={register}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Registrar mi 1%</Text>
        </Pressable>
      )}

      <EntryComposer
        photo={draftUri}
        onClose={() => setDraftUri(null)}
        onSaved={() => {
          setDraftUri(null);
          refresh();
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 24, paddingBottom: 24 },
  brand: { color: colors.accent, fontSize: 20, fontWeight: '800', marginTop: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  streak: {
    color: colors.text,
    fontSize: 144,
    fontWeight: '200',
    fontVariant: ['tabular-nums'],
  },
  streakLabel: { color: colors.muted, fontSize: 16, letterSpacing: 1 },
  pill: {
    marginTop: 32,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pillDone: { borderColor: colors.accent },
  pillText: { color: colors.muted, fontWeight: '600' },
  pillTextDone: { color: colors.accentBright },
  button: {
    backgroundColor: colors.accent,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
  },
  pressed: { opacity: 0.8 },
  buttonText: { color: colors.onAccent, fontSize: 17, fontWeight: '700' },
  card: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 16, padding: 12, gap: 12 },
  thumbnail: { width: 72, height: 72, borderRadius: 10 },
  cardText: { flex: 1, justifyContent: 'center', gap: 4 },
  category: { color: colors.accent, fontWeight: '700' },
  note: { color: colors.text },
});
