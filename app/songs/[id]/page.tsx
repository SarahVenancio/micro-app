import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';
import { Layout } from '../../../components/layout/Layout';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { getSongById } from '../../../constants/songs';
import { THEME } from '../../../constants/themes';

export default function SongDetailScreen() {
  const { id } = useLocalSearchParams();
  const song = getSongById(id as string);

  if (!song) {
    return (
      <Layout headerTitle="Música Não Encontrada">
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Música não encontrada</Text>
          <Link href="/songs" asChild>
            <Button
              title="Voltar para Lista"
              variant="primary"
              style={styles.button}
            />
          </Link>
        </View>
      </Layout>
    );
  }

  return (
    <Layout headerTitle={song.title} headerSubtitle={song.artist}>
      <ScrollView style={styles.container}>
        <Card style={styles.songInfo}>
          <Text style={styles.detailTitle}>Informações da Música</Text>
          
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Artista:</Text>
            <Text style={styles.detailValue}>{song.artist}</Text>
          </View>
          
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Duração:</Text>
            <Text style={styles.detailValue}>
              {Math.round(song.duration / 1000)} segundos
            </Text>
          </View>
          
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Dificuldade:</Text>
            <Text style={styles.detailValue}>{song.difficulty}</Text>
          </View>
          
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>BPM:</Text>
            <Text style={styles.detailValue}>{song.bpm}</Text>
          </View>
        </Card>

        <Card style={styles.lyricsCard}>
          <Text style={styles.detailTitle}>Letra da Música</Text>
          {song.lyrics.map((lyric, index) => (
            <Text key={lyric.id} style={styles.lyricLine}>
              {lyric.text}
            </Text>
          ))}
        </Card>
      </ScrollView>

      <View style={styles.actions}>
        <Link href={`/karaoke?songId=${song.id}`} asChild>
          <Button
            title="🎤 Cantar esta Música"
            variant="primary"
            size="large"
            style={styles.button}
          />
        </Link>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: THEME.spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: THEME.spacing.xl,
  },
  errorText: {
    ...THEME.typography.subtitle,
    color: THEME.colors.error,
    marginBottom: THEME.spacing.lg,
  },
  songInfo: {
    marginBottom: THEME.spacing.md,
  },
  lyricsCard: {
    marginBottom: THEME.spacing.md,
  },
  detailTitle: {
    ...THEME.typography.subtitle,
    color: THEME.colors.text.primary,
    marginBottom: THEME.spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: THEME.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  detailLabel: {
    color: THEME.colors.text.secondary,
  },
  detailValue: {
    color: THEME.colors.text.primary,
    fontWeight: '600',
  },
  lyricLine: {
    color: THEME.colors.text.primary,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs,
  },
  actions: {
    padding: THEME.spacing.md,
  },
  button: {
    width: '100%',
  },
});