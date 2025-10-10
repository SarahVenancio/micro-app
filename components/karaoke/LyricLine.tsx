import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from '../../constants/themes';
import { LyricProgress } from '../../types/karaoke';

interface LyricLineProps {
  text: string;
  isCurrent?: boolean;
  progress?: LyricProgress;
  isRecording?: boolean;
}

export const LyricLine: React.FC<LyricLineProps> = ({
  text,
  isCurrent = false,
  progress,
  isRecording = false,
}) => {
  const getTextStyle = () => {
    if (isCurrent && isRecording) {
      return [styles.text, styles.currentText];
    }
    
    if (progress) {
      switch (progress.status) {
        case 'correct':
          return [styles.text, styles.correctText];
        case 'partial':
          return [styles.text, styles.partialText];
        case 'incorrect':
          return [styles.text, styles.incorrectText];
        default:
          return [styles.text, styles.pendingText];
      }
    }
    
    return [styles.text, styles.pendingText];
  };

  const getContainerStyle = () => {
    if (isCurrent && isRecording) {
      return [styles.container, styles.currentContainer];
    }
    return styles.container;
  };

  return (
    <View style={getContainerStyle()}>
      <Text style={getTextStyle()}>{text}</Text>
      {progress && progress.accuracy > 0 && (
        <Text style={styles.accuracyText}>
          {Math.round(progress.accuracy)}%
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: THEME.spacing.md,
    marginVertical: THEME.spacing.xs,
    borderRadius: THEME.borderRadius.md,
    backgroundColor: THEME.colors.background.secondary,
  },
  currentContainer: {
    backgroundColor: THEME.colors.primary + '20',
    borderLeftWidth: 4,
    borderLeftColor: THEME.colors.primary,
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 24,
  },
  currentText: {
    color: THEME.colors.primary,
    fontWeight: 'bold',
    fontSize: 20,
  },
  correctText: {
    color: THEME.colors.success,
  },
  partialText: {
    color: THEME.colors.warning,
  },
  incorrectText: {
    color: THEME.colors.error,
  },
  pendingText: {
    color: THEME.colors.text.secondary,
  },
  accuracyText: {
    fontSize: 12,
    color: THEME.colors.text.tertiary,
    textAlign: 'center',
    marginTop: 4,
  },
});