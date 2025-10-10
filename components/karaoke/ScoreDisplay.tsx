import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from '../../constants/themes';

interface ScoreDisplayProps {
  score: number;
  accuracy?: number;
}

export const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ 
  score, 
  accuracy 
}) => {
  const getScoreColor = () => {
    if (score >= 80) return THEME.colors.success;
    if (score >= 60) return THEME.colors.warning;
    return THEME.colors.error;
  };

  return (
    <View style={styles.container}>
      <View style={styles.scoreCircle}>
        <Text style={[styles.scoreText, { color: getScoreColor() }]}>
          {Math.round(score)}
        </Text>
        <Text style={styles.scoreLabel}>Pontuação</Text>
      </View>
      
      {accuracy !== undefined && (
        <View style={styles.accuracyContainer}>
          <Text style={styles.accuracyLabel}>Precisão:</Text>
          <Text style={styles.accuracyValue}>
            {Math.round(accuracy)}%
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: THEME.spacing.md,
    backgroundColor: THEME.colors.background.secondary,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.md,
  },
  scoreCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 14,
    color: THEME.colors.text.secondary,
    marginTop: 4,
  },
  accuracyContainer: {
    alignItems: 'flex-end',
  },
  accuracyLabel: {
    fontSize: 14,
    color: THEME.colors.text.secondary,
    marginBottom: 4,
  },
  accuracyValue: {
    fontSize: 18,
    fontWeight: '600',
    color: THEME.colors.text.primary,
  },
});