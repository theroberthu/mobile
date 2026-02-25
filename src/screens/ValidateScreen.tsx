import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useIdeas } from '../context/IdeasContext';
import { ValidationCriteria, CRITERIA_LABELS } from '../models/Idea';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Validate'>;
  route: RouteProp<RootStackParamList, 'Validate'>;
};

const CRITERIA_KEYS: (keyof ValidationCriteria)[] = [
  'problemClarity',
  'targetAudience',
  'uniqueness',
  'feasibility',
  'marketPotential',
  'revenue',
];

export default function ValidateScreen({ navigation, route }: Props) {
  const { getIdea, validateIdea } = useIdeas();
  const idea = getIdea(route.params.ideaId);

  const [criteria, setCriteria] = useState<ValidationCriteria>({
    problemClarity: 3,
    targetAudience: 3,
    uniqueness: 3,
    feasibility: 3,
    marketPotential: 3,
    revenue: 3,
  });

  if (!idea) {
    return (
      <View style={styles.center}>
        <Text>Idea not found.</Text>
      </View>
    );
  }

  const setRating = (key: keyof ValidationCriteria, value: number) => {
    setCriteria((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    validateIdea(idea.id, criteria);
    navigation.replace('Results', { ideaId: idea.id });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Validate: {idea.title}</Text>
      <Text style={styles.subtitle}>
        Rate each criterion from 1 (weak) to 5 (strong)
      </Text>

      {CRITERIA_KEYS.map((key) => (
        <View key={key} style={styles.criteriaRow}>
          <Text style={styles.criteriaLabel}>{CRITERIA_LABELS[key]}</Text>
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((val) => (
              <TouchableOpacity
                key={val}
                style={[
                  styles.ratingButton,
                  criteria[key] === val && styles.ratingButtonActive,
                ]}
                onPress={() => setRating(key, val)}
              >
                <Text
                  style={[
                    styles.ratingText,
                    criteria[key] === val && styles.ratingTextActive,
                  ]}
                >
                  {val}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>See Results</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  content: { padding: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  heading: { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#6B7280', marginBottom: 24 },
  criteriaRow: { marginBottom: 20 },
  criteriaLabel: { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 },
  ratingRow: { flexDirection: 'row', gap: 8 },
  ratingButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingButtonActive: {
    borderColor: '#4F46E5',
    backgroundColor: '#4F46E5',
  },
  ratingText: { fontSize: 16, fontWeight: '600', color: '#6B7280' },
  ratingTextActive: { color: '#FFFFFF' },
  submitButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  submitButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
