import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated, useWindowDimensions, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Text } from './Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radius, font, gradients } from '../theme/theme';
import { featureCards, caregiver, patient } from '../data/appData';
import { useMenuOpen, closeMenu } from '../navigation/menu';
import { navigateTo, useActiveRoute } from '../navigation/navRef';

const mainItem = { key: 'Home', label: 'Home', icon: 'home', color: colors.primary, route: 'Home' };
const menuItems = featureCards.map((feature) => ({
  key: feature.key,
  label: feature.label,
  shortLabel: {
    Wellness: 'Wellness',
    Emergency: 'Emergency',
    Nutrition: 'Nutrition',
    Coordinator: 'Care plan',
    Coach: 'Care coach',
    Transportation: 'Rides',
    Respite: 'Backup care',
    Benefits: 'Benefits',
    Peer: 'Care circle',
  }[feature.key],
  icon: feature.icon,
  color: feature.color,
  route: feature.route,
}));

const accountItems = [
  { label: 'Care recipient profile', shortLabel: 'Care profile', icon: 'person-circle', route: 'CareProfile' },
  { label: 'Emergency contacts', shortLabel: 'Contacts', icon: 'call', route: 'Contacts' },
  { label: 'Settings', shortLabel: 'Settings', icon: 'settings', route: 'Settings' },
  { label: 'Help & support', shortLabel: 'Help', icon: 'help-buoy', route: 'Help' },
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
      <LinearGradient colors={gradients.sidebar} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.head}>
        <View style={styles.logoRow}>
          <Text style={styles.brandName}>LumaCare</Text>
          <View style={styles.logo}>
            <Ionicons name="heart" size={17} color={colors.white} />
          </View>
          {showClose ? (
            <Pressable
              onPress={onNavigate}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Close side menu"
              style={({ pressed }) => [styles.closeButton, pressed && styles.closeButtonPressed]}
            >
              <Ionicons name="close" size={21} color={colors.textMuted} />
            </Pressable>
          ) : null}
        </View>
        <Text style={styles.tagline}>Lighting the way for every caregiver</Text>
        <Pressable
          onPress={() => go('CareProfile')}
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
          <Ionicons name="chevron-forward" size={16} color={colors.textFaint} />
        </Pressable>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.menuBody} showsVerticalScrollIndicator={false}>
        <Text style={styles.section}>MAIN</Text>
        <Pressable
          onPress={() => go(mainItem.route)}
          accessibilityRole="button"
          accessibilityState={{ selected: active === mainItem.route }}
          style={({ pressed }) => [
            styles.row,
            active === mainItem.route && { backgroundColor: mainItem.color + '14' },
            pressed && styles.rowPressed,
          ]}
        >
          {active === mainItem.route ? <View style={[styles.activeRail, { backgroundColor: mainItem.color }]} /> : null}
          <View style={[styles.rowIcon, { backgroundColor: mainItem.color + '16' }]}>
            <Ionicons name={mainItem.icon as any} size={18} color={mainItem.color} />
          </View>
          <Text style={[styles.rowLabel, active === mainItem.route && { color: mainItem.color, fontWeight: '800' }]}>
            {mainItem.label}
          </Text>
          {active === mainItem.route ? <Ionicons name="chevron-forward" size={16} color={mainItem.color} /> : null}
        </Pressable>

        <Text style={[styles.section, styles.featureSection]}>ALL CARE FEATURES</Text>
        <View style={styles.featureGrid}>
          {menuItems.map((it) => {
            const isActive = active === it.route;
            return (
              <Pressable
                key={it.key}
                onPress={() => go(it.route)}
                accessibilityRole="button"
                accessibilityLabel={it.label}
                accessibilityState={{ selected: isActive }}
                style={({ pressed }) => [
                  styles.featureTile,
                  isActive && { backgroundColor: it.color + '14', borderColor: it.color + '42' },
                  pressed && styles.tilePressed,
                ]}
              >
                <View style={[styles.featureIcon, { backgroundColor: it.color + '16' }]}>
                  <Ionicons name={it.icon as any} size={19} color={it.color} />
                </View>
                <Text
                  style={[styles.featureLabel, isActive && { color: it.color }]}
                  numberOfLines={2}
                >
                  {it.shortLabel}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.divider} />
        <Text style={styles.section}>ACCOUNT</Text>
        <View style={styles.accountGrid}>
          {accountItems.map((x) => (
            <Pressable
              key={x.label}
              onPress={() => go(x.route)}
              accessibilityRole="button"
              accessibilityLabel={x.label}
              style={({ pressed }) => [styles.accountTile, pressed && styles.tilePressed]}
            >
              <View style={[styles.accountTileIcon, styles.accountIcon]}>
                <Ionicons name={x.icon as any} size={17} color={colors.textMuted} />
              </View>
              <Text style={styles.accountLabel} numberOfLines={1}>{x.shortLabel}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/** Temporary navigation drawer used consistently across phone, tablet, and desktop. */
export default function SideMenu() {
  const open = useMenuOpen();
  const { width } = useWindowDimensions();
  const PANEL_W = Math.min(320, Math.max(280, width - 40));
  const tx = useRef(new Animated.Value(-(PANEL_W + 16))).current;
  const fade = useRef(new Animated.Value(0)).current;
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) setMounted(true);
    Animated.parallel([
      Animated.timing(tx, { toValue: open ? 0 : -(PANEL_W + 16), duration: 240, useNativeDriver: true }),
      Animated.timing(fade, { toValue: open ? 1 : 0, duration: 240, useNativeDriver: true }),
    ]).start(({ finished }) => {
      if (finished && !open) setMounted(false);
    });
  }, [open, PANEL_W]);

  if (!mounted) return null;

  return (
    <View style={[StyleSheet.absoluteFill, styles.layer]} pointerEvents="box-none">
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
  layer: { zIndex: 1000 },
  backdrop: { backgroundColor: 'rgba(9,9,11,0.48)' },
  panel: {
    position: 'absolute',
    left: 10,
    top: 10,
    bottom: 10,
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    overflow: 'hidden',
    boxShadow: '8px 0 32px rgba(9, 9, 11, 0.16)',
    borderWidth: 1,
    borderColor: colors.border,
  },
  head: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.lg, borderBottomWidth: 1, borderBottomColor: colors.border },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  logo: { width: 32, height: 32, borderRadius: radius.md, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' },
  brandName: { color: colors.text, fontSize: font.h3, fontWeight: '800', letterSpacing: -0.3 },
  closeButton: {
    width: 38,
    height: 38,
    marginLeft: 'auto',
    borderRadius: radius.md,
    backgroundColor: colors.cardMuted,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonPressed: { backgroundColor: colors.border, transform: [{ scale: 0.97 }] },
  tagline: { color: colors.textMuted, fontSize: font.tiny, marginTop: 8 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, marginTop: spacing.lg, borderWidth: 1, borderColor: colors.border, boxShadow: '0 1px 3px rgba(9,9,11,0.06)' },
  profilePressed: { backgroundColor: colors.cardMuted, transform: [{ scale: 0.99 }] },
  avatar: { width: 50, height: 50, borderRadius: radius.md, backgroundColor: colors.cardMuted, borderWidth: 1, borderColor: colors.borderStrong },
  profileNameRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#22C55E', borderWidth: 1, borderColor: colors.white },
  pName: { color: colors.text, fontWeight: '800', fontSize: font.body },
  pRole: { color: colors.textMuted, fontSize: font.small, marginTop: 2 },
  menuBody: { paddingHorizontal: spacing.md, paddingTop: spacing.sm, paddingBottom: spacing.md },
  section: { fontSize: font.tiny, fontWeight: '800', color: colors.textFaint, letterSpacing: 0.6, marginTop: spacing.sm, marginBottom: spacing.xs, marginLeft: 6 },
  featureSection: { marginTop: spacing.lg },
  featureGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  featureTile: {
    width: '31%',
    minHeight: 74,
    paddingHorizontal: 4,
    paddingVertical: 7,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureIcon: { width: 32, height: 32, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', marginBottom: 5 },
  featureLabel: { minHeight: 28, textAlign: 'center', fontSize: 10, lineHeight: 13, fontWeight: '700', color: colors.textMuted },
  tilePressed: { backgroundColor: colors.cardMuted, transform: [{ scale: 0.97 }] },
  accountGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  accountTile: { width: '48%', minHeight: 44, flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.sm, borderRadius: radius.md, backgroundColor: colors.cardMuted },
  accountTileIcon: { width: 28, height: 28, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', marginRight: 7 },
  accountLabel: { flex: 1, fontSize: 10, fontWeight: '700', color: colors.textMuted },
  row: { minHeight: 52, flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 10, borderRadius: radius.md, overflow: 'hidden' },
  rowPressed: { backgroundColor: colors.cardMuted, transform: [{ scale: 0.985 }] },
  activeRail: { position: 'absolute', left: 0, width: 3, height: 24, borderRadius: 2 },
  rowIcon: { width: 34, height: 34, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  accountIcon: { backgroundColor: colors.cardMuted },
  rowLabel: { flex: 1, fontSize: font.body, fontWeight: '600', color: colors.text },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
});
