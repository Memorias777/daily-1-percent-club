import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TimelineItem } from '../../components/TimelineItem';
import { listEntries, type Entry } from '../../database/db';
import { colors } from '../../theme';

export default function DiaryScreen() {
  const db = useSQLiteContext();
  const [entries, setEntries] = useState<Entry[] | null>(null);

  useFocusEffect(
    useCallback(() => {
      listEntries(db)
        .then(setEntries)
        .catch(() => Alert.alert('Error', 'No se pudo leer tu diario.'));
    }, [db]),
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <FlatList
        data={entries ?? []}
        keyExtractor={(entry) => String(entry.id)}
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24 },
  title: { color: colors.text, fontSize: 28, fontWeight: '700', marginBottom: 24 },
  empty: { alignItems: 'center', marginTop: 96, gap: 4 },
  emptyText: { color: colors.muted },
});
