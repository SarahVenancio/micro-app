import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle 
} from 'react-native';
import { THEME } from '../../constants/themes';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  style,
  textStyle,
}) => {
  const getButtonStyle = () => {
    const baseStyle: ViewStyle = {
      borderRadius: THEME.borderRadius.lg,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    };

    const sizeStyle: ViewStyle = {
      paddingVertical: size === 'small' ? 8 : size === 'large' ? 16 : 12,
      paddingHorizontal: size === 'small' ? 16 : size === 'large' ? 32 : 24,
    };

    const variantStyle: ViewStyle = {
      primary: {
        backgroundColor: THEME.colors.primary,
      },
      secondary: {
        backgroundColor: THEME.colors.secondary,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: THEME.colors.primary,
      },
    }[variant];

    const disabledStyle: ViewStyle = disabled ? {
      backgroundColor: THEME.colors.text.tertiary,
      opacity: 0.6,
    } : {};

    return [baseStyle, sizeStyle, variantStyle, disabledStyle, style];
  };

  const getTextStyle = () => {
    const baseStyle: TextStyle = {
      fontWeight: '600',
    };

    const sizeStyle: TextStyle = {
      fontSize: size === 'small' ? 14 : size === 'large' ? 18 : 16,
    };

    const variantStyle: TextStyle = {
      primary: { color: '#FFFFFF' },
      secondary: { color: '#FFFFFF' },
      outline: { color: THEME.colors.primary },
    }[variant];

    const disabledStyle: TextStyle = disabled ? {
      color: THEME.colors.text.secondary,
    } : {};

    return [baseStyle, sizeStyle, variantStyle, disabledStyle, textStyle];
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading && (
        <ActivityIndicator 
          size="small" 
          color={variant === 'outline' ? THEME.colors.primary : '#FFFFFF'} 
          style={{ marginRight: 8 }}
        />
      )}
      <Text style={getTextStyle()}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
});