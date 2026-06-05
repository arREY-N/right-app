import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle
} from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  testID?: string;
  accessibilityLabel?: string;
  accessible?: boolean;
}

// Color palette
const COLORS = {
  primary: {
    bg: '#007AFF',
    text: '#FFFFFF',
    disabled: '#CCCCCC',
  },
  secondary: {
    bg: '#E8E8E8',
    text: '#000000',
    disabled: '#F0F0F0',
  },
  danger: {
    bg: '#FF3B30',
    text: '#FFFFFF',
    disabled: '#FFCCCC',
  },
};

// Spacing and sizing
const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

const SIZES = {
  small: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    fontSize: 14,
    borderRadius: 6,
  },
  medium: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    fontSize: 16,
    borderRadius: 8,
  },
  large: {
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    fontSize: 18,
    borderRadius: 10,
  },
};

const styles = StyleSheet.create({
  buttonBase: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderRadius: 8,
  },
  textBase: {
    fontWeight: '600',
    textAlign: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  loadingContainer: {
    marginRight: SPACING.sm,
  },
  disabledOpacity: {
    opacity: 0.6,
  },
});

const AppButton = React.forwardRef<View, AppButtonProps>(
  (
    {
      label,
      onPress,
      variant = 'primary',
      size = 'medium',
      disabled = false,
      loading = false,
      fullWidth = false,
      testID,
      accessibilityLabel,
      accessible = true,
    },
    ref
  ) => {
    const sizeConfig = SIZES[size];
    const variantColors = COLORS[variant];
    const isDisabledOrLoading = disabled || loading;

    const buttonStyles: Array<ViewStyle | undefined> = [
      styles.buttonBase,
      {
        backgroundColor: isDisabledOrLoading
          ? variantColors.disabled
          : variantColors.bg,
        paddingVertical: sizeConfig.paddingVertical,
        paddingHorizontal: sizeConfig.paddingHorizontal,
        borderRadius: sizeConfig.borderRadius,
      },
      fullWidth ? styles.fullWidth : undefined,
      isDisabledOrLoading ? styles.disabledOpacity : undefined,
    ];

    const textStyles: TextStyle[] = [
      styles.textBase,
      {
        fontSize: sizeConfig.fontSize,
        color: variantColors.text,
      },
    ];

    const handlePress = () => {
      if (!isDisabledOrLoading) {
        onPress();
      }
    };

    return (
      <Pressable
        ref={ref}
        style={buttonStyles}
        onPress={handlePress}
        disabled={isDisabledOrLoading}
        testID={testID}
        accessible={accessible}
        accessibilityLabel={accessibilityLabel || label}
        accessibilityRole="button"
        accessibilityState={{
          disabled: isDisabledOrLoading ? true: undefined,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {loading && (
            <View style={styles.loadingContainer} testID="button-loading-indicator">
              <ActivityIndicator
                size={size === 'small' ? 'small' : 'small'}
                color={variantColors.text}
              />
            </View>
          )}
          <Text style={textStyles}>{label}</Text>
        </View>
      </Pressable>
    );
  }
);

AppButton.displayName = 'AppButton';

export default AppButton;
