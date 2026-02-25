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
import { useIdeas } from '../context/IdeasContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'EditIdea'>;
  route: RouteProp<RootStackParamList, 'EditIdea'>;
};

export default function EditIdeaScreen({ navigation, route }: Props) {
  const { getIdea, updateIdea } = useIdeas();
  const idea = getIdea(route.params.ideaId);

  const [title, setTitle] = useState(idea?.title ?? '');
  const [problem, setProblem] = useState(idea?.problem ?? '');
  const [solution, setSolution] = useState(idea?.solution ?? '');
  const [targetAudience, setTargetAudience] = useState(idea?.targetAudience ?? '');

  if (!idea) {
    return (
      <View style={styles.center}>
        <Text>Idea not found.</Text>
      </View>
    );
  }

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Required', 'Give your idea a title.');
      return;
    }
    updateIdea(idea.id, {
      title: title.trim(),
      problem: problem.trim(),
      solution: solution.trim(),
      targetAudience: targetAudience.trim(),
    });
    navigation.goBack();
  };

  const handleValidate = () => {
    if (!title.trim()) {
      Alert.alert('Required', 'Give your idea a title.');
      return;
    }
    updateIdea(idea.id, {
      title: title.trim(),
      problem: problem.trim(),
      solution: solution.trim(),
      targetAudience: targetAudience.trim(),
    });
    navigation.navigate('Validate', { ideaId: idea.id });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>Edit Idea</Text>

      <Text style={styles.label}>Title *</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Problem Statement</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={problem}
        onChangeText={setProblem}
        multiline
        numberOfLines={3}
      />

      <Text style={styles.label}>Proposed Solution</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={solution}
        onChangeText={setSolution}
        multiline
        numberOfLines={3}
      />

      <Text style={styles.label}>Target Audience</Text>
      <TextInput
        style={styles.input}
        value={targetAudience}
        onChangeText={setTargetAudience}
      />

      <TouchableOpacity style={styles.primaryButton} onPress={handleValidate}>
        <Text style={styles.primaryButtonText}>Save & Validate</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={handleSave}>
        <Text style={styles.secondaryButtonText}>Save Draft</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  content: { padding: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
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
