import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Layout } from '../../components/layout/Layout';
import { LyricsDisplay } from '../../components/karaoke/LyricsDisplay';
import { RecordingControls } from '../../components/karaoke/RecordingControls';
import { ScoreDisplay } from '../../components/karaoke/ScoreDisplay';
import { Loading } from '../../components/ui/Loading';
import { useKaraokeEngine } from '../../hooks/useKaraokeEngine';
import { useSongs } from '../../hooks/useSongs';
import { THEME } from '../../constants/themes';

export default function KaraokeScreen() {
  const karaoke = useKaraokeEngine();
  const songs = useSongs();

  if (karaoke.isAnalyzing) {
    return (
      <Layout headerTitle="Analisando Performance">
        <Loading text="Analisando sua performance..." />
      </Layout>
    );
  }

  return (
    <Layout headerTitle="🎤 Modo Karaokê">
      <View style={styles.container}>
        <ScoreDisplay score={karaoke.score} />
        
        {karaoke.currentSong ? (
          <LyricsDisplay
            lyrics={karaoke.currentSong.lyrics}
            currentIndex={karaoke.currentLyricIndex}
            progress={karaoke.lyricProgress}
            isRecording={karaoke.isRecording}
          />
        ) : (
          <View style={styles.noSongContainer}>
            <Loading text="Selecione uma música para começar" />
          </View>
        )}

        <RecordingControls
          isRecording={karaoke.isRecording}
          onStartRecording={karaoke.startRecording}
          onStopRecording={karaoke.stopRecording}
          onPlayRecording={() => {
            if (karaoke.recordedAudio.uri) {
              // Implement play functionality
            }
          }}
          song={karaoke.currentSong}
          recordedAudioUri={karaoke.recordedAudio.uri}
        />
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: THEME.spacing.md,
  },
  noSongContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});