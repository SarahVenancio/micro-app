import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from '../../constants/themes';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: THEME.spacing.md,
    backgroundColor: THEME.colors.background.secondary,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  title: {
    ...THEME.typography.title,
    color: THEME.colors.text.primary,
    textAlign: 'center',
  },
  subtitle: {
    ...THEME.typography.subtitle,
    color: THEME.colors.text.secondary,
    textAlign: 'center',
    marginTop: THEME.spacing.xs,
  },
});