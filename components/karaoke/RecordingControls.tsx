import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from '../../constants/themes';
import { Button } from '../ui/Button';
import { Waveform } from '../ui/Waveform';
import { Song } from '../../types/karaoke';

interface RecordingControlsProps {
  isRecording: boolean;
  onStartRecording: (song: Song) => void;
  onStopRecording: () => void;
  onPlayRecording?: () => void;
  song: Song | null;
  recordedAudioUri?: string | null;
}

export const RecordingControls: React.FC<RecordingControlsProps> = ({
  isRecording,
  onStartRecording,
  onStopRecording,
  onPlayRecording,
  song,
  recordedAudioUri,
}) => {
  const handleStartRecording = () => {
    if (song) {
      onStartRecording(song);
    }
  };

  return (
    <View style={styles.container}>
      <Waveform isRecording={isRecording} isPlaying={false} />
      
      <View style={styles.controls}>
        {!isRecording ? (
          <Button
            title="🎤 Iniciar Gravação"
            onPress={handleStartRecording}
            variant="primary"
            size="large"
            disabled={!song}
            style={styles.button}
          />
        ) : (
          <Button
            title="⏹ Parar Gravação"
            onPress={onStopRecording}
            variant="secondary"
            size="large"
            style={styles.button}
          />
        )}
        
        {recordedAudioUri && onPlayRecording && (
          <Button
            title="▶ Ouvir Gravação"
            onPress={onPlayRecording}
            variant="outline"
            size="medium"
            style={styles.button}
          />
        )}
      </View>
      
      {!song && (
        <Text style={styles.noSongText}>
          Selecione uma música para começar
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: THEME.spacing.md,
    backgroundColor: THEME.colors.background.secondary,
    borderRadius: THEME.borderRadius.lg,
  },
  controls: {
    gap: THEME.spacing.sm,
  },
  button: {
    marginVertical: THEME.spacing.xs,
  },
  noSongText: {
    textAlign: 'center',
    color: THEME.colors.text.secondary,
    marginTop: THEME.spacing.sm,
    fontStyle: 'italic',
  },
});