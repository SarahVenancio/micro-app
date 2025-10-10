import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { THEME } from '../../constants/themes';
import { LyricLine } from './LyricLine';
import { Lyric, LyricProgress } from '../../types/karaoke';

interface LyricsDisplayProps {
  lyrics: Lyric[];
  currentIndex: number;
  progress: LyricProgress[];
  isRecording: boolean;
}

export const LyricsDisplay: React.FC<LyricsDisplayProps> = ({
  lyrics,
  currentIndex,
  progress,
  isRecording,
}) => {
  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {lyrics.map((lyric, index) => (
        <LyricLine
          key={lyric.id}
          text={lyric.text}
          isCurrent={index === currentIndex}
          progress={progress[index]}
          isRecording={isRecording}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: THEME.spacing.md,
  },
  content: {
    padding: THEME.spacing.sm,
  },
});