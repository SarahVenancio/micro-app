import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { THEME } from '../../constants/themes';
import { Card } from '../ui/Card';
import { Song } from '../../types/karaoke';

interface SongSelectorProps {
  songs: Song[];
  onSelectSong: (song: Song) => void;
  selectedSongId?: string;
}

export const SongSelector: React.FC<SongSelectorProps> = ({
  songs,
  onSelectSong,
  selectedSongId,
}) => {
  const renderSongItem = ({ item }: { item: Song }) => (
    <Card
      onPress={() => onSelectSong(item)}
      style={[
        styles.songCard,
        selectedSongId === item.id && styles.selectedSongCard,
      ]}
    >
      <Text style={styles.songTitle}>{item.title}</Text>
      <Text style={styles.songArtist}>{item.artist}</Text>
      <Text style={styles.songDetails}>
        {item.difficulty} • {Math.round(item.duration / 1000)}s
      </Text>
    </Card>
  );

  return (
    <FlatList
      data={songs}
      renderItem={renderSongItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    padding: THEME.spacing.sm,
  },
  songCard: {
    marginVertical: THEME.spacing.xs,
  },
  selectedSongCard: {
    borderColor: THEME.colors.primary,
    borderWidth: 2,
  },
  songTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: THEME.colors.text.primary,
    marginBottom: 4,
  },
  songArtist: {
    fontSize: 14,
    color: THEME.colors.primary,
    marginBottom: 4,
  },
  songDetails: {
    fontSize: 12,
    color: THEME.colors.text.secondary,
  },
});