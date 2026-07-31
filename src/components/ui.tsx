import React from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  ViewStyle,
  StyleProp,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './Typography';
import { colors, spacing, radius, font, shadow, layout } from '../theme/theme';
import { openMenu } from '../navigation/menu';

export function MenuButton({ color = colors.text }: { color?: string }) {
  return (
    <Pressable
      onPress={openMenu}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel="Open navigation menu"
      accessibilityState={{ expanded: false }}
      style={({ pressed }) => [styles.menuBtn, pressed && styles.menuBtnPressed]}
    >
      <Ionicons name="menu" size={22} color={color} />
    </Pressable>
  );
}

export function Screen({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Centered, max-width column so wide screens don't stretch the layout */}
        <View style={[styles.content, style]}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function Header({
  title,
  subtitle,
  right,
  onBack,
}: {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onBack?: () => void;
}) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <TouchableOpacity
          onPress={onBack}
          hitSlop={10}
          style={styles.menuBtn}
          activeOpacity={0.6}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </TouchableOpacity>
      ) : null}
      {!onBack ? <MenuButton /> : null}
      <View style={{ flex: 1, marginLeft: 6 }}>
        <Text style={styles.headerTitle}>{title}</Text>
        {subtitle ? <Text style={styles.headerSub}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

export function Card({
  children,
  style,
  onPress,
  accessibilityLabel,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  accessibilityLabel?: string;
}) {
  const Wrapper: any = onPress ? TouchableOpacity : View;
  const interactiveProps = onPress
    ? { activeOpacity: 0.85, accessibilityRole: 'button' as const, accessibilityLabel }
    : {};
  return (
    <Wrapper onPress={onPress} style={[styles.card, style]} {...interactiveProps}>
      {children}
    </Wrapper>
  );
}

export function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionTitle}>{children}</Text>
      {action}
    </View>
  );
}

export function Pill({ label, color = colors.primary, soft }: { label: string; color?: string; soft?: string }) {
  return (
    <View style={[styles.pill, { backgroundColor: soft ?? color + '18' }]}>
      <Text style={[styles.pillText, { color }]}>{label}</Text>
    </View>
  );
}

export function Button({
  label,
  onPress,
  color = colors.primary,
  variant = 'solid',
  icon,
  style,
}: {
  label: string;
  onPress?: () => void;
  color?: string;
  variant?: 'solid' | 'outline' | 'ghost';
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
}) {
  const isSolid = variant === 'solid';
  const isOutline = variant === 'outline';
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[
        styles.btn,
        {
          backgroundColor: isSolid ? color : isOutline ? 'transparent' : color + '14',
          borderColor: color,
          borderWidth: isOutline ? 1.5 : 0,
        },
        style,
      ]}
    >
      {icon ? (
        <Ionicons
          name={icon}
          size={18}
          color={isSolid ? colors.white : color}
          style={{ marginRight: 8 }}
          importantForAccessibility="no-hide-descendants"
        />
      ) : null}
      <Text style={[styles.btnText, { color: isSolid ? colors.white : color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

export function IconBadge({ icon, color, size = 44 }: { icon: keyof typeof Ionicons.glyphMap; color: string; size?: number }) {
  // Decorative in every current usage (always paired with adjacent label text)
  // — hidden from the accessibility tree so it doesn't fragment into its own
  // screen-reader stop next to the text that already carries the meaning.
  return (
    <View
      style={[styles.iconBadge, { backgroundColor: color + '18', width: size, height: size, borderRadius: size / 3 }]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <Ionicons name={icon} size={size * 0.5} color={color} />
    </View>
  );
}

export function ProgressBar({ value, color = colors.primary, track }: { value: number; color?: string; track?: string }) {
  return (
    <View style={[styles.track, { backgroundColor: track ?? color + '22' }]}>
      <View style={[styles.fill, { width: `${Math.min(100, Math.max(0, value * 100))}%`, backgroundColor: color }]} />
    </View>
  );
}

export function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { alignItems: 'center', paddingBottom: 48 },
  content: { width: '100%', maxWidth: layout.contentMax, padding: spacing.lg },
  menuBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuBtnPressed: { backgroundColor: colors.primarySoft, borderColor: colors.primary + '55', transform: [{ scale: 0.96 }] },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg },
  headerTitle: { fontSize: font.h1, fontWeight: '800', color: colors.text, letterSpacing: -0.5 },
  headerSub: { fontSize: font.body, color: colors.textMuted, marginTop: 2 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  sectionTitle: { fontSize: font.h3, fontWeight: '700', color: colors.text },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.pill, alignSelf: 'flex-start' },
  pillText: { fontSize: font.tiny, fontWeight: '700' },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: radius.md,
  },
  btnText: { fontSize: font.body, fontWeight: '700' },
  iconBadge: { alignItems: 'center', justifyContent: 'center' },
  track: { height: 8, borderRadius: 999, overflow: 'hidden', width: '100%' },
  fill: { height: '100%', borderRadius: 999 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
});
