import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useIdeas } from '../context/IdeasContext';
import { CRITERIA_LABELS, ValidationCriteria, getScoreLabel } from '../models/Idea';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Results'>;
  route: RouteProp<RootStackParamList, 'Results'>;
};

export default function ResultsScreen({ navigation, route }: Props) {
  const { getIdea, deleteIdea } = useIdeas();
  const idea = getIdea(route.params.ideaId);

  if (!idea || !idea.validation || idea.score === null) {
    return (
      <View style={styles.center}>
        <Text>No validation data found.</Text>
      </View>
    );
  }

  const scoreColor = idea.score >= 60 ? '#059669' : '#D97706';

  const handleDelete = () => {
    Alert.alert('Delete Idea', 'Are you sure you want to delete this idea?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteIdea(idea.id);
          navigation.popToTop();
        },
      },
    ]);
  };

  const handleRevalidate = () => {
    navigation.replace('Validate', { ideaId: idea.id });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>{idea.title}</Text>

      <View style={[styles.scoreCard, { borderColor: scoreColor }]}>
        <Text style={[styles.scoreValue, { color: scoreColor }]}>
          {idea.score}%
        </Text>
        <Text style={[styles.scoreLabel, { color: scoreColor }]}>
          {getScoreLabel(idea.score)}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Criteria Breakdown</Text>
      {(Object.keys(CRITERIA_LABELS) as (keyof ValidationCriteria)[]).map((key) => (
        <View key={key} style={styles.criteriaRow}>
          <Text style={styles.criteriaLabel}>{CRITERIA_LABELS[key]}</Text>
          <View style={styles.barContainer}>
            <View
              style={[
                styles.bar,
                { width: `${(idea.validation![key] / 5) * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.criteriaValue}>{idea.validation![key]}/5</Text>
        </View>
      ))}

      {idea.problem ? (
        <>
          <Text style={styles.sectionTitle}>Problem</Text>
          <Text style={styles.bodyText}>{idea.problem}</Text>
        </>
      ) : null}

      {idea.solution ? (
        <>
          <Text style={styles.sectionTitle}>Solution</Text>
          <Text style={styles.bodyText}>{idea.solution}</Text>
        </>
      ) : null}

      <TouchableOpacity style={styles.primaryButton} onPress={handleRevalidate}>
        <Text style={styles.primaryButtonText}>Re-validate</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.dangerButton} onPress={handleDelete}>
        <Text style={styles.dangerButtonText}>Delete Idea</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  content: { padding: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  heading: { fontSize: 24, fontWeight: '700', color: '#111827', marginBottom: 16 },
  scoreCard: {
    borderWidth: 2,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
  },
  scoreValue: { fontSize: 48, fontWeight: '800' },
  scoreLabel: { fontSize: 18, fontWeight: '600', marginTop: 4 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 12,
    marginTop: 8,
  },
  criteriaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  criteriaLabel: { width: 120, fontSize: 13, color: '#6B7280' },
  barContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginHorizontal: 8,
  },
  bar: { height: 8, backgroundColor: '#4F46E5', borderRadius: 4 },
  criteriaValue: { width: 30, fontSize: 13, color: '#374151', textAlign: 'right' },
  bodyText: { fontSize: 14, color: '#6B7280', marginBottom: 16, lineHeight: 20 },
  primaryButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  dangerButton: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  dangerButtonText: { color: '#EF4444', fontSize: 16, fontWeight: '600' },
});
