import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';
import { colors } from '../theme/theme';

// React Native has no font cascade: every <Text> must name a family, and with
// static Google fonts the weight is baked into the family name. This wrapper
// maps whatever fontWeight a style already uses onto the matching Inter face,
// so screens keep writing plain `fontWeight: '700'` and still get real Inter.
const weightToFamily: Record<string, string> = {
  '200': 'PlusJakartaSans_200ExtraLight',
  '300': 'PlusJakartaSans_300Light',
  '400': 'PlusJakartaSans_400Regular',
  '500': 'PlusJakartaSans_500Medium',
  '600': 'PlusJakartaSans_600SemiBold',
  '700': 'PlusJakartaSans_700Bold',
  '800': 'PlusJakartaSans_800ExtraBold',
  '900': 'PlusJakartaSans_800ExtraBold', // Jakarta has no Black; ExtraBold is the heaviest
  normal: 'PlusJakartaSans_400Regular',
  bold: 'PlusJakartaSans_700Bold',
};

export function Text({ style, ...props }: TextProps) {
  const flat = StyleSheet.flatten(style) as any;
  const weight = flat?.fontWeight != null ? String(flat.fontWeight) : '400';
  const fontFamily = weightToFamily[weight] ?? 'PlusJakartaSans_400Regular';
  return (
    <RNText
      {...props}
      style={[{ color: colors.text }, style, { fontFamily, fontWeight: undefined }]}
    />
  );
}
