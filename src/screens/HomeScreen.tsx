import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useIdeas } from '../context/IdeasContext';
import { Idea, getScoreLabel } from '../models/Idea';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function HomeScreen({ navigation }: Props) {
  const { ideas, loading } = useIdeas();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  const renderIdea = ({ item }: { item: Idea }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        item.status === 'validated'
          ? navigation.navigate('Results', { ideaId: item.id })
          : navigation.navigate('EditIdea', { ideaId: item.id })
      }
    >
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.title || 'Untitled Idea'}
        </Text>
        {item.score !== null && (
          <View
            style={[
              styles.badge,
              { backgroundColor: item.score >= 60 ? '#059669' : '#D97706' },
            ]}
          >
            <Text style={styles.badgeText}>
              {item.score}% — {getScoreLabel(item.score)}
            </Text>
          </View>
        )}
      </View>
      <Text style={styles.cardProblem} numberOfLines={2}>
        {item.problem || 'No problem statement yet'}
      </Text>
      <Text style={styles.cardMeta}>
        {item.status === 'validated' ? 'Validated' : 'Draft'} · {new Date(item.updatedAt).toLocaleDateString()}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {ideas.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyTitle}>No ideas yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap + to capture and validate your first idea
          </Text>
        </View>
      ) : (
        <FlatList
          data={ideas}
          keyExtractor={(item) => item.id}
          renderItem={renderIdea}
          contentContainerStyle={styles.list}
        />
      )}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('NewIdea')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  list: { padding: 16 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#111827', flex: 1 },
  badge: { borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2, marginLeft: 8 },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  cardProblem: { fontSize: 14, color: '#6B7280', marginBottom: 8 },
  cardMeta: { fontSize: 12, color: '#9CA3AF' },
  emptyTitle: { fontSize: 20, fontWeight: '600', color: '#374151', marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: '#9CA3AF', textAlign: 'center' },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  fabText: { color: '#FFFFFF', fontSize: 28, lineHeight: 30 },
});
