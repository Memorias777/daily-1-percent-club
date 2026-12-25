import { Image, StyleSheet, Text, View } from 'react-native';

import type { Entry } from '../database/db';
import { photoUri } from '../storage/photos';
import { colors } from '../theme';

/** "2026-12-25" -> "vie, 25 dic 2026". Se construye en hora local, no UTC. */
function formatDay(day: string): string {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date).toLocaleDateString('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function TimelineItem({ entry, isLast }: { entry: Entry; isLast: boolean }) {
  return (
    <View style={styles.row}>
      <View style={styles.rail}>
        <View style={styles.dot} />
        {!isLast && <View style={styles.line} />}
      </View>

      <View style={styles.body}>
        <Text style={styles.date}>
          {formatDay(entry.day)} · racha {entry.streak}
        </Text>
        <View style={styles.card}>
          <Image
            source={{ uri: photoUri(entry.photoFile) }}
            style={styles.photo}
            resizeMethod="resize"
            accessibilityLabel={`Foto de ${entry.category}`}
          />
          <View style={styles.text}>
            <Text style={styles.category}>{entry.category}</Text>
            {entry.note !== '' && <Text style={styles.note}>{entry.note}</Text>}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  rail: { width: 10, alignItems: 'center', paddingTop: 4 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.accent },
  line: { flex: 1, width: 1, marginTop: 4, backgroundColor: colors.border },
  body: { flex: 1, paddingBottom: 24, gap: 8 },
  date: { color: colors.muted, fontSize: 13 },
  card: { backgroundColor: colors.card, borderRadius: 16, overflow: 'hidden' },
  photo: { width: '100%', aspectRatio: 4 / 5 },
  text: { padding: 14, gap: 4 },
  category: { color: colors.accent, fontWeight: '700' },
  note: { color: colors.text, lineHeight: 20 },
});
