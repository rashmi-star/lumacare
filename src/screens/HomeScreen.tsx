import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Text } from '../components/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Card, SectionTitle, IconBadge, Pill, MenuButton } from '../components/ui';
import { colors, spacing, radius, font, gradients, shadow } from '../theme/theme';
import { caregiver, patient, todaySchedule, wellness, rides, featureCards, trustBadges } from '../data/mockData';

export default function HomeScreen({ navigation }: any) {
  const nextUp = todaySchedule.find((s) => !s.done);
  const nextRide = rides.find((r) => r.status === 'scheduled');
  const done = todaySchedule.filter((s) => s.done).length;

  return (
    <Screen>
      {/* Greeting */}
      <View style={styles.greetRow}>
        <MenuButton />
        <View style={{ flex: 1, marginLeft: 6 }}>
          <Text style={styles.hi}>Good afternoon, {caregiver.name}</Text>
          <Text style={styles.sub}>Caring for {patient.nickname} · {patient.name}</Text>
        </View>
        <Image source={caregiver.avatar} style={styles.avatar} contentFit="cover" accessibilityLabel={`Portrait of ${caregiver.name}`} />
      </View>

      {/* AI daily brief hero */}
      <LinearGradient colors={gradients.hero} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.brief}>
        <View style={styles.briefTop}>
          <View style={styles.briefBadge}>
            <Ionicons name="sparkles" size={13} color="#fff" />
            <Text style={styles.briefTag}>LumaCare AI · Daily brief</Text>
          </View>
        </View>
        <Text style={styles.briefText}>
          {patient.nickname} has a checkup at 2:30 PM — I booked a wheelchair-accessible ride for 2:00.
          Warfarin is due at noon. Your sleep's been low; take a break at 3:15.
        </Text>
        <View style={styles.briefStats}>
          <Brief label="Tasks done" value={`${done}/${todaySchedule.length}`} />
          <Brief label="Meds on track" value="94%" />
          <Brief label="Strain" value={wellness.strainLabel.split(' ')[0]} />
        </View>
      </LinearGradient>

      {/* Next up */}
      {nextUp && (
        <Card onPress={() => navigation.navigate('Coordinator')} style={styles.nextCard}>
          <View style={styles.nextLeft}>
            <View style={[styles.nextBar, { backgroundColor: colors.primary }]} />
            <View>
              <Pill label="NEXT UP" color={colors.primary} />
              <Text style={styles.nextTitle}>{nextUp.title}</Text>
              <Text style={styles.nextSub}>{nextUp.subtitle}</Text>
            </View>
          </View>
          <Text style={styles.time}>{nextUp.time}</Text>
        </Card>
      )}

      {/* Ride banner */}
      {nextRide && (
        <Card onPress={() => navigation.navigate('Transportation')} style={{ backgroundColor: colors.transportSoft, borderWidth: 1, borderColor: colors.border }}>
          <View style={styles.rowCenter}>
            <IconBadge icon="car" color={colors.transport} />
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={styles.rideTitle}>{nextRide.eta}</Text>
              <Text style={styles.rideSub}>{nextRide.driver} · to {nextRide.to}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.transport} />
          </View>
        </Card>
      )}

      {/* Feature cards (numbered, like reference) */}
      <SectionTitle>Your AI care toolkit</SectionTitle>
      {featureCards.map((f) => (
        <Card key={f.key} onPress={() => navigation.navigate(f.route)} style={styles.feature}>
          <View style={styles.featureIconWrap}>
            <View style={[styles.featureIcon, { backgroundColor: f.color + '16' }]}>
              <Ionicons name={f.icon as any} size={22} color={f.color} />
            </View>
            <View style={[styles.featureNum, { backgroundColor: f.color }]}>
              <Text style={styles.featureNumText}>{f.num}</Text>
            </View>
          </View>
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={styles.featureTitle}>{f.label}</Text>
            <Text style={styles.featureDesc}>{f.desc}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
        </Card>
      ))}

      {/* Emergency strip */}
      <TouchableOpacity activeOpacity={0.9} onPress={() => navigation.navigate('Emergency')}>
        <LinearGradient colors={gradients.emergency} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.sos}>
          <View style={styles.sosIcon}>
            <Ionicons name="warning" size={20} color="#fff" />
          </View>
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={styles.sosTitle}>Emergency Mode</Text>
            <Text style={styles.sosSub}>Hands-free voice guidance · one-tap 911</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>

      {/* Trust badges */}
      <View style={styles.trustRow}>
        {trustBadges.map((b) => (
          <View key={b.label} style={styles.trust}>
            <Ionicons name={b.icon as any} size={18} color={colors.textMuted} />
            <Text style={styles.trustText}>{b.label}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

function Brief({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.briefStat}>
      <Text style={styles.briefStatVal}>{value}</Text>
      <Text style={styles.briefStatLbl}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  greetRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.lg },
  hi: { fontSize: font.h2, fontWeight: '800', color: colors.text, letterSpacing: -0.4 },
  sub: { fontSize: font.body, color: colors.textMuted, marginTop: 2 },
  avatar: { width: 46, height: 46, borderRadius: 15, backgroundColor: colors.primarySoft, borderWidth: 2, borderColor: colors.white },
  brief: { borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md },
  briefTop: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  briefBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.18)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.pill },
  briefTag: { color: '#fff', fontWeight: '700', fontSize: font.tiny, marginLeft: 5 },
  briefText: { color: '#fff', fontSize: font.body, lineHeight: 21, opacity: 0.98 },
  briefStats: { flexDirection: 'row', marginTop: spacing.lg, gap: spacing.sm },
  briefStat: { flex: 1, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: radius.md, padding: spacing.md },
  briefStatVal: { color: '#fff', fontWeight: '800', fontSize: font.h3 },
  briefStatLbl: { color: '#fff', opacity: 0.85, fontSize: font.tiny, marginTop: 2 },
  nextCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nextLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  nextBar: { width: 4, height: 46, borderRadius: 2, marginRight: spacing.md },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  time: { fontSize: font.small, fontWeight: '700', color: colors.textMuted },
  nextTitle: { fontSize: font.body, fontWeight: '700', color: colors.text, marginTop: 6 },
  nextSub: { fontSize: font.small, color: colors.textMuted, marginTop: 1 },
  rideTitle: { fontSize: font.body, fontWeight: '700', color: colors.text },
  rideSub: { fontSize: font.small, color: colors.textMuted, marginTop: 2 },
  feature: { flexDirection: 'row', alignItems: 'center' },
  featureIconWrap: { width: 46, height: 46 },
  featureIcon: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  featureNum: { position: 'absolute', top: -4, left: -4, width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  featureNumText: { color: '#fff', fontSize: 10, fontWeight: '900' },
  featureTitle: { fontSize: font.body, fontWeight: '800', color: colors.text },
  featureDesc: { fontSize: font.small, color: colors.textMuted, marginTop: 2, lineHeight: 18 },
  sos: { flexDirection: 'row', alignItems: 'center', borderRadius: radius.lg, padding: spacing.lg, marginTop: spacing.sm, ...shadow.soft },
  sosIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.22)', alignItems: 'center', justifyContent: 'center' },
  sosTitle: { color: '#fff', fontWeight: '800', fontSize: font.h3 },
  sosSub: { color: '#fff', opacity: 0.92, fontSize: font.small, marginTop: 2 },
  trustRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: spacing.xl, gap: spacing.md },
  trust: { flexDirection: 'row', alignItems: 'center', width: '47%', gap: 8 },
  trustText: { fontSize: font.small, color: colors.textMuted, fontWeight: '600' },
});
