import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated, useWindowDimensions, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Text } from './Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius, font, gradients } from '../theme/theme';
import { featureCards, caregiver, patient } from '../data/mockData';
import { useMenuOpen, closeMenu } from '../navigation/menu';
import { navigateTo, useActiveRoute } from '../navigation/navRef';

const menuItems = [
  { key: 'Home', label: 'Home', icon: 'home', color: colors.primary, route: 'Home' },
  ...featureCards.map((f) => ({ key: f.key, label: f.label, icon: f.icon, color: f.color, route: f.route })),
];

const accountItems = [
  { label: 'Care recipient profile', icon: 'person-circle', route: 'CareProfile' },
  { label: 'Emergency contacts', icon: 'call', route: 'Contacts' },
  { label: 'Settings', icon: 'settings', route: 'Settings' },
  { label: 'Help & support', icon: 'help-buoy', route: 'Help' },
];

/** Shared panel contents — used by both the docked sidebar and the overlay drawer. */
function SideMenuContent({ onNavigate, showClose = false }: { onNavigate?: () => void; showClose?: boolean }) {
  const active = useActiveRoute();
  const go = (route: string) => {
    onNavigate?.();
    requestAnimationFrame(() => navigateTo(route));
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
      <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.head}>
        <View style={styles.logoRow}>
          <View style={styles.logo}>
            <Ionicons name="sunny" size={20} color={colors.brand} />
          </View>
          <Text style={styles.brandName}>LumaCare</Text>
          {showClose ? (
            <Pressable
              onPress={onNavigate}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Close side menu"
              style={({ pressed }) => [styles.closeButton, pressed && styles.closeButtonPressed]}
            >
              <Ionicons name="close" size={22} color={colors.white} />
            </Pressable>
          ) : null}
        </View>
        <Text style={styles.tagline}>Lighting the way for every caregiver</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${caregiver.name}, ${caregiver.relationship}`}
          style={({ pressed }) => [styles.profile, pressed && styles.profilePressed]}
        >
          <Image
            source={caregiver.avatar}
            style={styles.avatar}
            contentFit="cover"
            transition={180}
            accessibilityLabel={`Portrait of ${caregiver.name}`}
          />
          <View style={{ flex: 1 }}>
            <View style={styles.profileNameRow}>
              <Text style={styles.pName}>{caregiver.name}</Text>
              <View style={styles.onlineDot} />
            </View>
            <Text style={styles.pRole}>Caring for {patient.nickname}</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="rgba(255,255,255,0.75)" />
        </Pressable>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.menuBody} showsVerticalScrollIndicator={false}>
        <Text style={styles.section}>CARE TOOLS</Text>
        {menuItems.map((it) => {
          const isActive = active === it.route;
          return (
            <Pressable
              key={it.key}
              onPress={() => go(it.route)}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              style={({ pressed }) => [
                styles.row,
                isActive && { backgroundColor: it.color + '14' },
                pressed && styles.rowPressed,
              ]}
            >
              {isActive ? <View style={[styles.activeRail, { backgroundColor: it.color }]} /> : null}
              <View style={[styles.rowIcon, { backgroundColor: it.color + '16' }]}>
                <Ionicons name={it.icon as any} size={18} color={it.color} />
              </View>
              <Text style={[styles.rowLabel, isActive && { color: it.color, fontWeight: '800' }]}>{it.label}</Text>
              {isActive ? <Ionicons name="chevron-forward" size={16} color={it.color} /> : null}
            </Pressable>
          );
        })}

        <View style={styles.divider} />
        <Text style={styles.section}>ACCOUNT</Text>
        {accountItems.map((x) => (
          <Pressable
            key={x.label}
            onPress={() => go(x.route)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          >
            <View style={[styles.rowIcon, styles.accountIcon]}>
              <Ionicons name={x.icon as any} size={18} color={colors.textMuted} />
            </View>
            <Text style={styles.rowLabel2}>{x.label}</Text>
            <Ionicons name="chevron-forward" size={15} color={colors.textFaint} />
          </Pressable>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>LumaCare · v1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/** Temporary navigation drawer used consistently across phone, tablet, and desktop. */
export default function SideMenu() {
  const open = useMenuOpen();
  const { width } = useWindowDimensions();
  const PANEL_W = Math.min(336, Math.max(288, width * 0.86));
  const tx = useRef(new Animated.Value(-PANEL_W)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) setMounted(true);
    Animated.parallel([
      Animated.timing(tx, { toValue: open ? 0 : -PANEL_W, duration: 240, useNativeDriver: true }),
      Animated.timing(fade, { toValue: open ? 1 : 0, duration: 240, useNativeDriver: true }),
    ]).start(({ finished }) => {
      if (finished && !open) setMounted(false);
    });
  }, [open, PANEL_W]);

  if (!mounted) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Animated.View style={[StyleSheet.absoluteFill, styles.backdrop, { opacity: fade }]}>
        <Pressable style={{ flex: 1 }} onPress={closeMenu} />
      </Animated.View>
      <Animated.View style={[styles.panel, { width: PANEL_W, transform: [{ translateX: tx }] }]}>
        <SideMenuContent onNavigate={closeMenu} showClose />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { backgroundColor: 'rgba(20,31,40,0.44)' },
  panel: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors.card,
    borderTopRightRadius: radius.xl,
    borderBottomRightRadius: radius.xl,
    overflow: 'hidden',
    boxShadow: '8px 0 32px rgba(36, 50, 61, 0.18)',
  },
  head: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xl },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  brandName: { color: '#fff', fontSize: font.h3, fontWeight: '900', marginLeft: 10, letterSpacing: -0.3 },
  closeButton: {
    width: 38,
    height: 38,
    marginLeft: 'auto',
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonPressed: { backgroundColor: 'rgba(255,255,255,0.24)', transform: [{ scale: 0.96 }] },
  tagline: { color: '#fff', opacity: 0.9, fontSize: font.tiny, marginTop: 8 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 11, backgroundColor: 'rgba(255,255,255,0.16)', borderRadius: radius.lg, padding: spacing.md, marginTop: spacing.lg, borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)' },
  profilePressed: { backgroundColor: 'rgba(255,255,255,0.23)', transform: [{ scale: 0.985 }] },
  avatar: { width: 48, height: 48, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.9)', borderWidth: 2, borderColor: 'rgba(255,255,255,0.75)' },
  profileNameRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#B8F2D0', borderWidth: 1, borderColor: 'rgba(255,255,255,0.8)' },
  pName: { color: '#fff', fontWeight: '800', fontSize: font.body },
  pRole: { color: '#fff', opacity: 0.85, fontSize: font.small, marginTop: 1 },
  menuBody: { paddingHorizontal: spacing.md, paddingTop: spacing.md, paddingBottom: spacing.xl },
  section: { fontSize: font.tiny, fontWeight: '800', color: colors.textFaint, letterSpacing: 0.6, marginTop: spacing.sm, marginBottom: spacing.xs, marginLeft: 6 },
  row: { minHeight: 52, flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 10, borderRadius: radius.md, overflow: 'hidden' },
  rowPressed: { backgroundColor: colors.cardMuted, transform: [{ scale: 0.985 }] },
  activeRail: { position: 'absolute', left: 0, width: 3, height: 24, borderRadius: 2 },
  rowIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  accountIcon: { backgroundColor: colors.cardMuted },
  rowLabel: { flex: 1, fontSize: font.body, fontWeight: '600', color: colors.text },
  rowLabel2: { flex: 1, fontSize: font.body, fontWeight: '500', color: colors.textMuted },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  footer: { alignItems: 'center', paddingVertical: spacing.lg },
  footerText: { fontSize: font.tiny, color: colors.textFaint },
});
