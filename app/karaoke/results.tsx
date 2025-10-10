import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { Layout } from '../../components/layout/Layout';
import { Button } from '../../components/ui/Button';
import { ScoreDisplay } from '../../components/karaoke/ScoreDisplay';
import { THEME } from '../../constants/themes';

export default function ResultsScreen() {
  const score = 85;
  const accuracy = 87;

  return (
    <Layout headerTitle="📊 Resultados">
      <ScrollView style={styles.container}>
        <View style={styles.resultsContainer}>
          <ScoreDisplay score={score} accuracy={accuracy} />
          
          <View style={styles.details}>
            <Text style={styles.sectionTitle}>Detalhes da Performance</Text>
            
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Precisão de Letra:</Text>
              <Text style={styles.detailValue}>87%</Text>
            </View>
            
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Timing:</Text>
              <Text style={styles.detailValue}>92%</Text>
            </View>
            
            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Entonação:</Text>
              <Text style={styles.detailValue}>78%</Text>
            </View>
          </View>
          
          <View style={styles.feedback}>
            <Text style={styles.feedbackTitle}>Feedback</Text>
            <Text style={styles.feedbackText}>
              Excelente performance! Sua precisão de letra foi muito boa. 
              Continue praticando para melhorar a entonação.
            </Text>
          </View>
        </View>
      </ScrollView>
      
      <View style={styles.actions}>
        <Link href="/karaoke" asChild>
          <Button
            title="🎵 Tentar Novamente"
            variant="primary"
            size="large"
            style={styles.button}
          />
        </Link>
        
        <Link href="/songs" asChild>
          <Button
            title="📋 Escolher Outra Música"
            variant="outline"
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
  },
  resultsContainer: {
    padding: THEME.spacing.lg,
  },
  details: {
    backgroundColor: THEME.colors.background.secondary,
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.md,
    marginTop: THEME.spacing.lg,
  },
  sectionTitle: {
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
  feedback: {
    backgroundColor: THEME.colors.background.secondary,
    borderRadius: THEME.borderRadius.lg,
    padding: THEME.spacing.md,
    marginTop: THEME.spacing.lg,
  },
  feedbackTitle: {
    ...THEME.typography.subtitle,
    color: THEME.colors.text.primary,
    marginBottom: THEME.spacing.sm,
  },
  feedbackText: {
    color: THEME.colors.text.secondary,
    lineHeight: 20,
  },
  actions: {
    padding: THEME.spacing.lg,
    gap: THEME.spacing.md,
  },
  button: {
    width: '100%',
  },
});