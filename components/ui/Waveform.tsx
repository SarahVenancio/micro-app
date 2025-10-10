import React from 'react';
import { View, StyleSheet } from 'react-native';
import { THEME } from '../../constants/themes';

interface WaveformProps {
  isRecording?: boolean;
  isPlaying?: boolean;
  bars?: number;
}

export const Waveform: React.FC<WaveformProps> = ({ 
  isRecording = false, 
  isPlaying = false,
  bars = 20 
}) => {
  const generateBars = () => {
    return Array.from({ length: bars }, (_, index) => {
      const height = isRecording || isPlaying 
        ? Math.random() * 30 + 5 
        : 5;
      
      return (
        <View
          key={index}
          style={[
            styles.bar,
            {
              height,
              backgroundColor: isRecording 
                ? THEME.colors.error 
                : isPlaying 
                ? THEME.colors.success 
                : THEME.colors.text.tertiary,
            },
          ]}
        />
      );
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.waveform}>{generateBars()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: THEME.spacing.md,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 40,
    gap: 2,
  },
  bar: {
    width: 3,
    borderRadius: 2,
  },
});