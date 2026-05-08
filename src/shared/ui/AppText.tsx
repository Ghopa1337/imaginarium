import { PropsWithChildren } from 'react';
import { StyleProp, StyleSheet, Text, TextStyle } from 'react-native';

import { colors } from '@shared/theme';

type TextVariant = 'title' | 'subtitle' | 'body' | 'caption';

type AppTextProps = PropsWithChildren<{
  variant?: TextVariant;
  color?: string;
  style?: StyleProp<TextStyle>;
}>;

export function AppText({
  children,
  color = colors.text,
  variant = 'body',
  style
}: AppTextProps) {
  return <Text style={[styles.base, styles[variant], { color }, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  base: {
    letterSpacing: 0
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 36
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26
  },
  body: {
    fontSize: 16,
    lineHeight: 24
  },
  caption: {
    fontSize: 13,
    lineHeight: 18
  }
});
