// app/index.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Karaoke from '../components/Karaoke';

export default function Index() {
  return (
    <View style={styles.container}>
      <Karaoke />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});