import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../components/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Header, Card, SectionTitle, IconBadge, ProgressBar, Button, PhotoBanner } from '../components/ui';
import { colors, spacing, radius, font, gradients } from '../theme/theme';
import { wellness, wellnessTips, caregiver, burnoutAlert } from '../data/appData';

const moods: { icon: keyof typeof Ionicons.glyphMap; label: string; v: number }[] = [
  { icon: 'happy-outline', label: 'Great', v: 5 },
  { icon: 'happy-outline', label: 'Good', v: 4 },
  { icon: 'remove-circle-outline', label: 'Okay', v: 3 },
  { icon: 'sad-outline', label: 'Low', v: 2 },
  { icon: 'sad-outline', label: 'Drained', v: 1 },
];

export default function WellnessScreen({ navigation }: any) {
  const [mood, setMood] = useState<number | null>(null);
  const [checkedIn, setCheckedIn] = useState(false);

  const strainColor =
    wellness.strainScore > 66 ? colors.warning : wellness.strainScore > 40 ? colors.info : colors.success;

  const alertColor = burnoutAlert.level === 'high' ? colors.emergency : burnoutAlert.level === 'elevated' ? colors.warning ?? colors.transport : colors.info ?? colors.coordinator;

  return (
    <Screen>
      <Header title="Your Wellness" subtitle={`${caregiver.streakDays}-day check-in streak`} />
      <PhotoBanner
        source={require('../../assets/features/home-caregiver-hero.png')}
        title="A pause is part of the care plan"
        subtitle="Your wellbeing is a care outcome too. LumaCare watches workload trends so you do not have to."
        imagePosition="center"
      />

      {/* Predictive burnout alert — reads the trend, not just today */}
      <Card style={[styles.alertCard, { borderColor: alertColor + '55', backgroundColor: alertColor + '10' }]}>
        <View style={styles.alertTop}>
          <IconBadge icon="pulse" color={alertColor} />
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={[styles.alertKicker, { color: alertColor }]}>
              {burnoutAlert.level === 'high' ? 'HIGH BURNOUT RISK' : burnoutAlert.level === 'elevated' ? 'ELEVATED BURNOUT RISK' : 'WORTH WATCHING'}
            </Text>
            <Text style={styles.alertHeadline}>{burnoutAlert.headline}</Text>
          </View>
        </View>
        {burnoutAlert.signals.map((s) => (
          <View key={s} style={styles.signalRow}>
            <Ionicons name="ellipse" size={5} color={alertColor} style={{ marginTop: 7 }} />
            <Text style={styles.signalText}>{s}</Text>
          </View>
        ))}
        <Button
          label={burnoutAlert.action.label}
          color={alertColor}
          icon="people-circle"
          onPress={() => navigation?.navigate?.(burnoutAlert.action.route)}
          style={{ marginTop: spacing.md }}
        />
      </Card>

      {/* Strain ring */}
      <LinearGradient colors={gradients.wellness} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
        <View style={styles.heroRow}>
          <View style={styles.ring}>
            <Text style={styles.ringNum}>{wellness.strainScore}</Text>
            <Text style={styles.ringLbl}>/100</Text>
          </View>
          <View style={{ flex: 1, marginLeft: spacing.lg }}>
            <Text style={styles.heroLabel}>Caregiver strain</Text>
            <Text style={styles.heroValue}>{wellness.strainLabel}</Text>
            <Text style={styles.heroNote}>
              Based on sleep, workload, and check-ins from Apple Health.
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Daily check-in */}
      <SectionTitle>Daily check-in</SectionTitle>
      <Card>
        {!checkedIn ? (
          <>
            <Text style={styles.checkQ}>How are you feeling today?</Text>
            <View style={styles.moodRow}>
              {moods.map((m) => (
                <TouchableOpacity
                  key={m.v}
                  style={[styles.mood, mood === m.v && { backgroundColor: colors.wellnessSoft, borderColor: colors.wellness }]}
                  onPress={() => setMood(m.v)}
                >
                  <Ionicons name={m.icon} size={24} color={mood === m.v ? colors.wellness : colors.textMuted} />
                  <Text style={[styles.moodLbl, mood === m.v && { color: colors.wellness, fontWeight: '700' }]}>{m.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Button
              label="Complete check-in"
              color={colors.wellness}
              icon="checkmark-circle"
              onPress={() => setCheckedIn(true)}
              disabled={!mood}
              style={{ marginTop: spacing.lg, opacity: mood ? 1 : 0.5 }}
            />
          </>
        ) : (
          <View style={styles.doneBox}>
            <Ionicons name="checkmark-circle" size={40} color={colors.wellness} />
            <Text style={styles.doneTitle}>Thanks for checking in</Text>
            <Text style={styles.doneSub}>
              I noticed your energy is lower than usual. I've tailored today's suggestions to help you recharge.
            </Text>
          </View>
        )}
      </Card>

      {/* Health metrics */}
      <SectionTitle>This week</SectionTitle>
      <View style={styles.metricRow}>
        <MetricCard icon="moon" color={colors.coach} value={`${wellness.sleepHrs}h`} label="Avg sleep" sub={`goal ${wellness.sleepGoal}h`} progress={wellness.sleepHrs / wellness.sleepGoal} />
        <MetricCard icon="heart" color={colors.emergency} value={`${wellness.restingHr}`} label="Resting HR" sub="bpm" progress={0.6} />
      </View>
      <View style={styles.metricRow}>
        <MetricCard icon="list" color={colors.transport} value={`${wellness.tasksToday}`} label="Tasks today" sub={`avg ${wellness.tasksAvg}`} progress={wellness.tasksToday / 20} />
        <MetricCard icon="trending-down" color={colors.wellness} value="7 days" label="Mood trend" sub="slightly low" progress={0.4} />
      </View>

      {/* AI recommendations */}
      <SectionTitle>Recommended for you</SectionTitle>
      {wellnessTips.map((t) => (
        <Card key={t.id} style={styles.tip}>
          <IconBadge icon={t.icon as any} color={t.accent} />
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={styles.tipTitle}>{t.title}</Text>
            <Text style={styles.tipBody}>{t.body}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
        </Card>
      ))}
    </Screen>
  );
}

function MetricCard({ icon, color, value, label, sub, progress }: any) {
  return (
    <Card style={styles.metric}>
      <View style={styles.metricTop}>
        <IconBadge icon={icon} color={color} size={36} />
        <Text style={styles.metricVal}>{value}</Text>
      </View>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricSub}>{sub}</Text>
      <View style={{ marginTop: spacing.sm }}>
        <ProgressBar value={progress} color={color} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md },
  heroRow: { flexDirection: 'row', alignItems: 'center' },
  ring: { width: 88, height: 88, borderRadius: 44, borderWidth: 8, borderColor: 'rgba(255,255,255,0.35)', alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  ringNum: { color: '#fff', fontSize: 30, fontWeight: '900' },
  ringLbl: { color: '#fff', opacity: 0.8, fontSize: font.small, marginLeft: 1, marginTop: 8 },
  heroLabel: { color: '#fff', opacity: 0.9, fontSize: font.small, fontWeight: '600' },
  heroValue: { color: '#fff', fontSize: font.h3, fontWeight: '800', marginTop: 2 },
  heroNote: { color: '#fff', opacity: 0.85, fontSize: font.tiny, marginTop: 6, lineHeight: 15 },
  checkQ: { fontSize: font.body, fontWeight: '700', color: colors.text, marginBottom: spacing.md },
  moodRow: { flexDirection: 'row', justifyContent: 'space-between' },
  mood: { alignItems: 'center', width: '18.5%', paddingVertical: spacing.sm, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border },
  moodLbl: { fontSize: font.tiny, color: colors.textMuted, marginTop: 4 },
  doneBox: { alignItems: 'center', paddingVertical: spacing.sm },
  doneTitle: { fontSize: font.h3, fontWeight: '700', color: colors.text, marginTop: spacing.sm },
  doneSub: { fontSize: font.body, color: colors.textMuted, textAlign: 'center', marginTop: 6, lineHeight: 20 },
  metricRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  metric: { flex: 1 },
  metricTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  metricVal: { fontSize: font.h2, fontWeight: '900', color: colors.text },
  metricLabel: { fontSize: font.small, fontWeight: '700', color: colors.text, marginTop: spacing.sm },
  metricSub: { fontSize: font.tiny, color: colors.textFaint, marginTop: 1 },
  tip: { flexDirection: 'row', alignItems: 'center' },
  tipTitle: { fontSize: font.body, fontWeight: '700', color: colors.text },
  tipBody: { fontSize: font.small, color: colors.textMuted, marginTop: 2, lineHeight: 18 },
  alertCard: { borderWidth: 1.5 },
  alertTop: { flexDirection: 'row', alignItems: 'flex-start' },
  alertKicker: { fontSize: font.tiny, fontWeight: '900', letterSpacing: 0.5 },
  alertHeadline: { fontSize: font.body, fontWeight: '700', color: colors.text, marginTop: 4, lineHeight: 20 },
  signalRow: { flexDirection: 'row', marginTop: spacing.sm, paddingLeft: 2 },
  signalText: { fontSize: font.small, color: colors.textMuted, marginLeft: 8, flex: 1, lineHeight: 18 },
});
