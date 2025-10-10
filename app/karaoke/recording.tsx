import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Layout } from '../../components/layout/Layout';
import { Button } from '../../components/ui/Button';
import { Waveform } from '../../components/ui/Waveform';
import { THEME } from '../../constants/themes';

export default function RecordingScreen() {
  return (
    <Layout headerTitle="🎵 Gravando">
      <View style={styles.container}>
        <View style={styles.recordingInfo}>
          <Waveform isRecording={true} bars={30} />
          <Text style={styles.recordingText}>Gravando...</Text>
          <Text style={styles.timer}>00:25</Text>
        </View>
        
        <View style={styles.controls}>
          <Button
            title="⏹ Parar Gravação"
            onPress={() => {}}
            variant="error"
            size="large"
            style={styles.stopButton}
          />
        </View>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: THEME.spacing.lg,
    justifyContent: 'space-between',
  },
  recordingInfo: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  recordingText: {
    ...THEME.typography.subtitle,
    color: THEME.colors.error,
    marginTop: THEME.spacing.md,
  },
  timer: {
    ...THEME.typography.title,
    color: THEME.colors.text.primary,
    marginTop: THEME.spacing.sm,
  },
  controls: {
    alignItems: 'center',
  },
  stopButton: {
    width: '100%',
  },
});