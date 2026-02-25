import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getScoreLabel } from '../models/Idea';

interface ScoreRingProps {
  score: number;
  size?: number;
}

export default function ScoreRing({ score, size = 80 }: ScoreRingProps) {
  const color = score >= 60 ? '#059669' : '#D97706';

  return (
    <View style={[styles.ring, { width: size, height: size, borderRadius: size / 2, borderColor: color }]}>
      <Text style={[styles.value, { color, fontSize: size * 0.3 }]}>{score}%</Text>
      <Text style={[styles.label, { color, fontSize: size * 0.13 }]}>
        {getScoreLabel(score)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  value: { fontWeight: '800' },
  label: { fontWeight: '600' },
});
