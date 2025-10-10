import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { THEME } from '../../constants/themes';

interface FooterProps {
  version?: string;
}

export const Footer: React.FC<FooterProps> = ({ version = '1.0.0' }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Karaoke Master v{version}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: THEME.spacing.md,
    backgroundColor: THEME.colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    alignItems: 'center',
  },
  text: {
    color: THEME.colors.text.tertiary,
    fontSize: 12,
  },
});