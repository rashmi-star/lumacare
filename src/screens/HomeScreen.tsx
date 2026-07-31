import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Text } from '../components/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Card, SectionTitle } from '../components/ui';
import { Ring, Segmented, StatRow } from '../components/charts';
import { openMenu } from '../navigation/menu';
import { colors, spacing, radius, font, gradients, shadow } from '../theme/theme';
import { caregiver, patient, todaySchedule, rides, featureCards, hydration } from '../data/appData';

const shortName: Record<string, string> = {
  Nutrition: 'Nutrition',
  Coach: 'Coach',
  Respite: 'Respite',
  Benefits: 'Benefits',
  Peer: 'Peers',
};

const primaryRoutes = new Set(['Coordinator', 'Emergency', 'Wellness', 'Transportation']);
const moreCareTools = featureCards.filter((feature) => !primaryRoutes.has(feature.route));

const timeInMinutes = (time: string) => {
  const [clock, period] = time.split(' ');
  const [rawHour, minute] = clock.split(':').map(Number);
  const hour = (rawHour % 12) + (period === 'PM' ? 12 : 0);
  return hour * 60 + minute;
};

export default function HomeScreen({ navigation }: any) {
  const [period, setPeriod] = useState('Daily');
  const [showNotification, setShowNotification] = useState(false);
  const nextRide = rides.find((r) => r.status === 'scheduled');
  const done = todaySchedule.filter((s) => s.done).length;
  const total = todaySchedule.length;
  const hydraPct = hydration.current / hydration.goal;
  const nextTasks = todaySchedule
    .filter((task) => !task.done)
    .sort((a, b) => timeInMinutes(a.time) - timeInMinutes(b.time))
    .slice(0, 3);

  const openTask = (type: string) => {
    navigation.navigate(type === 'ride' ? 'Transportation' : 'Coordinator');
  };

  return (
    <Screen style={{ padding: 0 }}>
      {/* Realistic photo hero */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/features/home-caregiver-hero.png')}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition="center"
          accessibilityLabel="A family caregiver taking a restorative pause while her father rests nearby"
        />
        <LinearGradient
          colors={['rgba(5,47,52,0.05)', 'rgba(5,47,52,0.34)', 'rgba(5,47,52,0.9)']}
          locations={[0, 0.48, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.headerRow}>
          <Pressable onPress={openMenu} hitSlop={8} accessibilityRole="button" accessibilityLabel="Open navigation menu" style={styles.iconBtn}>
            <Ionicons name="menu" size={20} color="#fff" />
          </Pressable>
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={styles.hello}>Hello, {caregiver.name}</Text>
            <Text style={styles.helloSub}>Caring for {patient.nickname} · {patient.name}</Text>
          </View>
          <Pressable
            onPress={() => setShowNotification((visible) => !visible)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            accessibilityState={{ expanded: showNotification }}
            style={styles.iconBtn}
          >
            <Ionicons name="notifications-outline" size={20} color="#fff" />
            <View style={styles.notificationDot} />
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('CareProfile')}
            accessibilityRole="button"
            accessibilityLabel="Open caregiver profile"
          >
            <Image source={caregiver.avatar} style={styles.avatar} contentFit="cover" accessibilityLabel={`Portrait of ${caregiver.name}`} />
          </Pressable>
        </View>
      </View>

      <View style={styles.body}>
        {showNotification ? (
          <Card
            onPress={() => navigation.navigate('Transportation')}
            style={styles.notificationCard}
            accessibilityLabel="Ride confirmed. Open accessible rides."
          >
            <View style={styles.notificationIcon}>
              <Ionicons name="car" size={18} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.notificationTitle}>Ride confirmed</Text>
              <Text style={styles.notificationText}>Wheelchair-accessible pickup is ready for 2:00 PM.</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
          </Card>
        ) : null}

        <Card
          style={[styles.todayCard, showNotification && styles.todayCardAfterNotification]}
          accessibilityLabel={`${nextTasks.length} things left today`}
        >
          <View style={styles.todayHeader}>
            <View>
              <Text style={styles.eyebrow}>TODAY · {nextTasks.length} NEXT</Text>
              <Text style={styles.todayTitle}>Dad’s care, at a glance</Text>
            </View>
            <View style={styles.progressPill}>
              <Ionicons name="checkmark-circle" size={15} color={colors.primary} />
              <Text style={styles.progressText}>{done}/{total} done</Text>
            </View>
          </View>
          <View style={styles.taskList}>
            {nextTasks.map((task, index) => (
              <Pressable
                key={task.id}
                onPress={() => openTask(task.type)}
                accessibilityRole="button"
                accessibilityLabel={`${task.time}, ${task.title}. ${task.subtitle}`}
                style={({ pressed }) => [
                  styles.taskRow,
                  index < nextTasks.length - 1 && styles.taskDivider,
                  pressed && styles.taskPressed,
                ]}
              >
                <Text style={styles.taskTime}>{task.time}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text style={styles.taskSubtitle} numberOfLines={1}>{task.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={17} color={colors.textFaint} />
              </Pressable>
            ))}
          </View>
        </Card>

        {/* Activity Tracker card */}
        <SectionTitle>Activity tracker</SectionTitle>
        <Card>
          <Segmented options={['Daily', 'Weekly', 'Monthly']} value={period} onChange={setPeriod} />
          <View style={styles.ringRow}>
            <Ring value={done / total} big={`${done}/${total}`} label="Care tasks" color={colors.primary} track={colors.primarySoft} />
            <Ring value={hydraPct} big={`${Math.round(hydraPct * 100)}%`} label="Hydration" color={colors.info} track={colors.cardMuted} />
          </View>
          <View style={styles.vitals}>
            <StatRow icon="heart" iconColor={colors.emergency} label="Heart rate" low="68" lowNote="Resting" high="96" highNote="Bpm" />
            <View style={styles.vitalDivider} />
            <StatRow icon="water" iconColor={colors.info} label="Blood sugar" low="90" lowNote="Normal" highColor={colors.warning} high="142" highNote="Fasting" />
          </View>
        </Card>

        {/* Live ride */}
        {nextRide && (
          <Card onPress={() => navigation.navigate('Transportation')} style={styles.rideCard} accessibilityLabel="Upcoming ride">
            <View style={[styles.rideIcon, { backgroundColor: colors.primarySoft }]}>
              <Ionicons name="car" size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={styles.rideTitle}>{nextRide.eta}</Text>
              <Text style={styles.rideSub}>{nextRide.driver} · to {nextRide.to}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textFaint} />
          </Card>
        )}

        {/* Secondary services live here; primary destinations stay in the floating dock. */}
        <SectionTitle>More ways we can help</SectionTitle>
        <View style={styles.grid}>
          {moreCareTools.map((f) => (
            <TouchableOpacity
              key={f.key}
              style={styles.tile}
              activeOpacity={0.8}
              onPress={() => navigation.navigate(f.route)}
              accessibilityRole="button"
              accessibilityLabel={f.label}
            >
              <View style={[styles.tileIcon, { backgroundColor: colors.primarySoft }]}>
                <Ionicons name={f.icon as any} size={22} color={colors.primary} />
              </View>
              <Text style={styles.tileLabel} numberOfLines={1}>{shortName[f.key] ?? f.key}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 264,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    backgroundColor: colors.primary,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  notificationDot: { position: 'absolute', right: 9, top: 8, width: 7, height: 7, borderRadius: 4, backgroundColor: '#F87171', borderWidth: 1, borderColor: '#fff' },
  hello: { fontSize: font.h3, fontWeight: '800', color: '#fff' },
  helloSub: { fontSize: font.small, color: 'rgba(255,255,255,0.85)', marginTop: 1 },
  avatar: { width: 40, height: 40, borderRadius: 12, marginLeft: spacing.sm, borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)' },
  body: { paddingHorizontal: spacing.lg },
  notificationCard: { flexDirection: 'row', alignItems: 'center', marginTop: -24, marginBottom: spacing.md },
  notificationIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  notificationTitle: { fontSize: font.small, fontWeight: '800', color: colors.text },
  notificationText: { fontSize: font.tiny, lineHeight: 17, color: colors.textMuted, marginTop: 2 },
  todayCard: { marginTop: -24, padding: 0, overflow: 'hidden', ...shadow.card },
  todayCardAfterNotification: { marginTop: 0 },
  todayHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.lg, paddingBottom: spacing.md },
  eyebrow: { fontSize: font.tiny, fontWeight: '800', color: colors.primary, letterSpacing: 0.7 },
  todayTitle: { fontSize: font.h3, fontWeight: '800', color: colors.text, marginTop: 4 },
  progressPill: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 999, backgroundColor: colors.primarySoft, paddingHorizontal: 9, paddingVertical: 6 },
  progressText: { fontSize: font.tiny, fontWeight: '800', color: colors.primary },
  taskList: { borderTopWidth: 1, borderTopColor: colors.border },
  taskRow: { minHeight: 66, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  taskDivider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  taskPressed: { backgroundColor: colors.cardMuted },
  taskTime: { width: 62, fontSize: font.tiny, fontWeight: '800', color: colors.primary, fontVariant: ['tabular-nums'] },
  taskTitle: { fontSize: font.small, fontWeight: '700', color: colors.text },
  taskSubtitle: { fontSize: font.tiny, color: colors.textMuted, marginTop: 2 },
  ringRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: spacing.lg, marginBottom: spacing.sm },
  vitals: { borderTopWidth: 1, borderTopColor: colors.border, marginTop: spacing.sm, paddingTop: spacing.xs },
  vitalDivider: { height: 1, backgroundColor: colors.border },
  rideCard: { flexDirection: 'row', alignItems: 'center' },
  rideIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  rideTitle: { fontSize: font.body, fontWeight: '700', color: colors.text },
  rideSub: { fontSize: font.small, color: colors.textMuted, marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: {
    width: '22%', minWidth: 72, alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md,
    paddingVertical: spacing.md, borderWidth: 1, borderColor: colors.border, ...shadow.soft,
  },
  tileIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  tileLabel: { fontSize: font.tiny, fontWeight: '700', color: colors.text },
});
