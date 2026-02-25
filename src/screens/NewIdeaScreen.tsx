import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { useIdeas } from '../context/IdeasContext';
import { createEmptyIdea } from '../models/Idea';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'NewIdea'>;
};

export default function NewIdeaScreen({ navigation }: Props) {
  const { addIdea } = useIdeas();
  const [title, setTitle] = useState('');
  const [problem, setProblem] = useState('');
  const [solution, setSolution] = useState('');
  const [targetAudience, setTargetAudience] = useState('');

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Required', 'Give your idea a title.');
      return;
    }
    const idea = {
      ...createEmptyIdea(uuidv4()),
      title: title.trim(),
      problem: problem.trim(),
      solution: solution.trim(),
      targetAudience: targetAudience.trim(),
    };
    addIdea(idea);
    navigation.replace('Validate', { ideaId: idea.id });
  };

  const handleSaveDraft = () => {
    if (!title.trim()) {
      Alert.alert('Required', 'Give your idea a title.');
      return;
    }
    const idea = {
      ...createEmptyIdea(uuidv4()),
      title: title.trim(),
      problem: problem.trim(),
      solution: solution.trim(),
      targetAudience: targetAudience.trim(),
    };
    addIdea(idea);
    navigation.popToTop();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Capture Your Idea</Text>

      <Text style={styles.label}>Title *</Text>
      <TextInput
        style={styles.input}
        placeholder="A short name for your idea"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Problem Statement</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="What problem does this solve?"
        value={problem}
        onChangeText={setProblem}
        multiline
        numberOfLines={3}
      />

      <Text style={styles.label}>Proposed Solution</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="How will you solve it?"
        value={solution}
        onChangeText={setSolution}
        multiline
        numberOfLines={3}
      />

      <Text style={styles.label}>Target Audience</Text>
      <TextInput
        style={styles.input}
        placeholder="Who is this for?"
        value={targetAudience}
        onChangeText={setTargetAudience}
      />

      <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
        <Text style={styles.primaryButtonText}>Save & Validate</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={handleSaveDraft}>
        <Text style={styles.secondaryButtonText}>Save as Draft</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  content: { padding: 24 },
  heading: { fontSize: 24, fontWeight: '700', color: '#111827', marginBottom: 24 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 16,
    color: '#111827',
  },
  textArea: { minHeight: 80, textAlignVertical: 'top' },
  primaryButton: {
    backgroundColor: '#4F46E5',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  secondaryButton: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryButtonText: { color: '#4F46E5', fontSize: 16, fontWeight: '600' },
});
