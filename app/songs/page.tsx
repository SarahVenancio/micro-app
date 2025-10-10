import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Layout } from '../../components/layout/Layout';
import { SongSelector } from '../../components/karaoke/SongSelector';
import { useSongs } from '../../hooks/useSongs';
import { useKaraokeEngine } from '../../hooks/useKaraokeEngine';
import { Song } from '../../types/karaoke';

export default function SongsScreen() {
  const songs = useSongs();
  const karaoke = useKaraokeEngine();

  const handleSelectSong = (song: Song) => {
    karaoke.selectSong(song);
    // Navigate to karaoke screen or show confirmation
  };

  return (
    <Layout headerTitle="🎵 Escolha sua Música">
      <View style={styles.container}>
        <SongSelector
          songs={songs.songs}
          onSelectSong={handleSelectSong}
          selectedSongId={karaoke.currentSong?.id}
        />
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});