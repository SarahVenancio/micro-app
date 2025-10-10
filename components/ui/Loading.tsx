import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { THEME } from '../../constants/themes';

interface LoadingProps {
  size?: 'small' | 'large';
  text?: string;
  color?: string;
}

export const Loading: React.FC<LoadingProps> = ({ 
  size = 'large', 
  text, 
  color = THEME.colors.primary 
}) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color} />
      {text && <Text style={styles.text}>{text}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: THEME.spacing.xl,
  },
  text: {
    marginTop: THEME.spacing.md,
    color: THEME.colors.text.secondary,
    fontSize: 16,
  },
});