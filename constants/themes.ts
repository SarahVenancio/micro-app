export const COLORS = {
  primary: '#007AFF',
  primaryDark: '#0056CC',
  secondary: '#5856D6',
  success: '#4CD964',
  warning: '#FFCC00',
  error: '#FF3B30',
  
  background: {
    primary: '#1a1a1a',
    secondary: '#2a2a2a',
    tertiary: '#333333',
  },
  
  text: {
    primary: '#FFFFFF',
    secondary: '#888888',
    tertiary: '#666666',
  },
  
  border: '#444444',
};

export const THEME = {
  colors: COLORS,
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    round: 9999,
  },
  typography: {
    title: {
      fontSize: 24,
      fontWeight: 'bold' as const,
    },
    subtitle: {
      fontSize: 18,
      fontWeight: '600' as const,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
    },
    caption: {
      fontSize: 14,
      fontWeight: '400' as const,
    },
  },
};