import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../../components/Screen';
import { TimelineItem } from '../../components/TimelineItem';
import { diary } from '../../database/db';
import type { Entry } from '../../database/model';
import { colors } from '../../theme';
import { notify } from '../../utils/dialog';

export default function DiaryScreen() {
  const [entries, setEntries] = useState<Entry[] | null>(null);

  useFocusEffect(
    useCallback(() => {
      diary
        .listEntries()
        .then(setEntries)
        .catch(() => notify('Error', 'No se pudo leer tu diario.'));
    }, []),
  );

  return (
    <Screen>
      <FlatList
        data={entries ?? []}
        keyExtractor={(entry) => entry.day}
        renderItem={({ item, index }) => (
          <TimelineItem entry={item} isLast={index === (entries?.length ?? 0) - 1} />
        )}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<Text style={styles.title}>Diario</Text>}
        ListEmptyComponent={
          entries ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>Aún no hay nada aquí.</Text>
              <Text style={styles.emptyText}>Registra tu primer 1% en Hoy.</Text>
            </View>
          ) : undefined
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700', marginBottom: 24 },
  empty: { alignItems: 'center', marginTop: 96, gap: 4 },
  emptyText: { color: colors.muted },
});
