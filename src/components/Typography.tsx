import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';
import { colors } from '../theme/theme';

// React Native has no font cascade: every <Text> must name a family, and with
// static Google fonts the weight is baked into the family name. This wrapper
// maps whatever fontWeight a style already uses onto the right face — pairing
// two families for hierarchy with zero per-screen edits:
//   • Sora   → display headings & big numbers (weights 800/900)
//   • Lexend → all body & UI text (an accessibility-tuned, high-legibility face,
//              well suited to older/stressed caregivers)
const weightToFamily: Record<string, string> = {
  '300': 'Lexend_300Light',
  '400': 'Lexend_400Regular',
  '500': 'Lexend_500Medium',
  '600': 'Lexend_600SemiBold',
  '700': 'Lexend_700Bold',
  '800': 'Sora_800ExtraBold',
  '900': 'Sora_800ExtraBold', // Sora's heaviest is ExtraBold
  normal: 'Lexend_400Regular',
  bold: 'Lexend_700Bold',
};

export function Text({ style, ...props }: TextProps) {
  const flat = StyleSheet.flatten(style) as any;
  const weight = flat?.fontWeight != null ? String(flat.fontWeight) : '400';
  const fontFamily = weightToFamily[weight] ?? 'Lexend_400Regular';
  return (
    <RNText
      {...props}
      style={[{ color: colors.text }, style, { fontFamily, fontWeight: undefined }]}
    />
  );
}
