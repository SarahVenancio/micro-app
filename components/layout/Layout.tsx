import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { THEME } from '../../constants/themes';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  headerTitle?: string;
  headerSubtitle?: string;
  showFooter?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  headerTitle,
  headerSubtitle,
  showFooter = true,
}) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {headerTitle && (
          <Header title={headerTitle} subtitle={headerSubtitle} />
        )}
        
        <View style={styles.content}>
          {children}
        </View>
        
        {showFooter && <Footer />}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background.primary,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});