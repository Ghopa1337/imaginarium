import { PropsWithChildren } from 'react';
import {
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  TextStyle,
  ViewStyle
} from 'react-native';

import { colors, spacing } from '@shared/theme';

import { AppText } from './AppText';

type ButtonVariant = 'primary' | 'secondary';

type ButtonProps = PropsWithChildren<
  PressableProps & {
    variant?: ButtonVariant;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
  }
>;

export function Button({
  children,
  disabled,
  style,
  textStyle,
  variant = 'primary',
  ...pressableProps
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && !disabled ? styles.pressed : null,
        disabled ? styles.disabled : null,
        style
      ]}
      {...pressableProps}
    >
      <AppText
        variant="body"
        color={variant === 'primary' ? colors.surface : colors.primary}
        style={[styles.label, textStyle]}
      >
        {children}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingHorizontal: spacing.lg
  },
  primary: {
    backgroundColor: colors.primary
  },
  secondary: {
    backgroundColor: colors.surfaceMuted
  },
  pressed: {
    opacity: 0.85
  },
  disabled: {
    opacity: 0.5
  },
  label: {
    fontWeight: '700',
    textAlign: 'center'
  }
});
