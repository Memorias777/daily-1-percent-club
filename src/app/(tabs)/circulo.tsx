import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Screen } from '../../components/Screen';
import { diary } from '../../database/db';
import { colors } from '../../theme';
import { confirm, notify } from '../../utils/dialog';

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
}

export default function CircleScreen() {
  const [localOnly, setLocalOnly] = useState(true);
  const [size, setSize] = useState<{ photos: number; database: number } | null>(null);

  const load = useCallback(async () => {
    try {
      setLocalOnly((await diary.getPrivacy()) === 'local');
      setSize(await diary.storageUsage());
    } catch {
      notify('Error', 'No se pudieron leer los ajustes.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const togglePrivacy = async (value: boolean) => {
    setLocalOnly(value);
    try {
      await diary.setPrivacy(value ? 'local' : 'milestones');
    } catch {
      setLocalOnly(!value);
      notify('Error', 'No se pudo guardar el ajuste.');
    }
  };

  const deleteAll = async () => {
    const accepted = await confirm(
      '¿Borrar todo?',
      'Se borrarán tus fotos, notas y racha. No se puede deshacer.',
      'Borrar todo',
    );
    if (!accepted) return;
    try {
      await diary.deleteAll();
    } catch {
      notify('Error', 'No se pudieron borrar los datos.');
    }
    await load();
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Círculo</Text>

        <Text style={styles.section}>Privacidad</Text>
        <View style={[styles.card, styles.row]}>
          <View style={styles.flex}>
            <Text style={styles.label}>Solo local</Text>
            <Text style={styles.hint}>
              {localOnly
                ? 'Nada sale de tu dispositivo.'
                : 'Podrás compartir hitos cuando llegue el Círculo. Hoy no se sube nada.'}
            </Text>
          </View>
          <Switch
            accessibilityLabel="Solo local"
            value={localOnly}
            onValueChange={togglePrivacy}
            trackColor={{ true: colors.accent, false: colors.border }}
            thumbColor={colors.text}
            {...(Platform.OS === 'web' && { activeThumbColor: colors.text })}
          />
        </View>

        <Text style={styles.section}>Backup</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: true }}
          disabled
          style={[styles.card, styles.disabled]}>
          <Text style={styles.label}>Conectar Google Drive (Próximamente)</Text>
        </Pressable>

        <Text style={styles.section}>Almacenamiento</Text>
        <View style={styles.card}>
          <Text style={styles.total}>
            {size ? formatBytes(size.photos + size.database) : '…'}
          </Text>
          <Text style={styles.hint}>
            {size
              ? `Fotos ${formatBytes(size.photos)} · Datos ${formatBytes(size.database)}`
              : 'Calculando…'}
          </Text>
        </View>

        <Link href="/privacidad" style={styles.link}>
          Política de privacidad
        </Link>
        <Pressable accessibilityRole="button" onPress={deleteAll}>
          <Text style={styles.danger}>Borrar todos mis datos</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24, gap: 8 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700' },
  section: { color: colors.muted, fontSize: 13, marginTop: 24 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, gap: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  flex: { flex: 1, gap: 4 },
  label: { color: colors.text, fontSize: 16, fontWeight: '600' },
  hint: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  disabled: { opacity: 0.4 },
  link: { color: colors.muted, textAlign: 'center', marginTop: 32, paddingVertical: 8 },
  danger: { color: '#E5675F', textAlign: 'center', paddingVertical: 8 },
  total: { color: colors.text, fontSize: 32, fontWeight: '300' },
});
