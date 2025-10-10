import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { THEME } from '../constants/themes';

export default function HomeScreen() {
  return (
    <Layout headerTitle="🎤 Karaoke Master" headerSubtitle="Cante, grave e divirta-se!">
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.welcomeText}>
            Bem-vindo ao Karaoke Master!
          </Text>
          <Text style={styles.description}>
            Escolha suas músicas favoritas, cante junto com a letra e receba feedback em tempo real sobre sua performance.
          </Text>
        </View>
        
        <View style={styles.buttonsContainer}>
          <Link href="/karaoke" asChild>
            <Button
              title="🎵 Começar Karaokê"
              variant="primary"
              size="large"
              style={styles.button}
            />
          </Link>
          
          <Link href="/songs" asChild>
            <Button
              title="📋 Ver Músicas"
              variant="outline"
              size="large"
              style={styles.button}
            />
          </Link>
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    ...THEME.typography.title,
    color: THEME.colors.text.primary,
    textAlign: 'center',
    marginBottom: THEME.spacing.md,
  },
  description: {
    ...THEME.typography.body,
    color: THEME.colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonsContainer: {
    gap: THEME.spacing.md,
  },
  button: {
    width: '100%',
  },
});