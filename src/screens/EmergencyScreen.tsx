import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Text } from '../components/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Header, Card, SectionTitle, Button, Divider } from '../components/ui';
import { colors, spacing, radius, font, gradients } from '../theme/theme';
import { emergencyGuides, emergencyContacts, patient, EmergencyGuide } from '../data/mockData';

export default function EmergencyScreen() {
  const [active, setActive] = useState<EmergencyGuide | null>(null);
  const [alertSent, setAlertSent] = useState(false);

  return (
    <Screen>
      <Header title="Emergency" subtitle="Hands-free, voice-guided help" />

      {/* Big SOS */}
      <LinearGradient colors={gradients.emergency} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.sosCard}>
        <View style={styles.pulseWrap}>
          <Pulse />
          <View style={styles.sosInner}>
            <Ionicons name="call" size={30} color="#fff" />
          </View>
        </View>
        <Text style={styles.sosTitle}>Call 911</Text>
        <Text style={styles.sosSub}>One tap to dial. Location shared automatically.</Text>
        <View style={styles.voiceHint}>
          <Ionicons name="mic" size={14} color="#fff" />
          <Text style={styles.voiceHintText}>“Hey Luma, Dad collapsed and needs CPR”</Text>
        </View>
      </LinearGradient>

      {/* Patient critical info */}
      <Card style={{ backgroundColor: colors.emergencySoft }}>
        <View style={styles.rowCenter}>
          <Ionicons name="alert-circle" size={18} color={colors.emergency} />
          <Text style={styles.critTitle}>Responder info for {patient.name}</Text>
        </View>
        <Divider />
        <Info label="Age / Blood type" value={`${patient.age} · ${patient.bloodType}`} />
        <Info label="Conditions" value={patient.conditions.join(', ')} />
        <Info label="Allergies" value={patient.allergies.join(', ')} />
        <Info label="Critical" value={patient.emergencyNote} danger />
      </Card>

      {/* Alert contacts */}
      <SectionTitle>Alert emergency contacts</SectionTitle>
      <Card>
        <Text style={styles.consent}>
          With your consent, LumaCare sends an AI-written alert with {patient.nickname}'s condition and
          your live location.
        </Text>
        {emergencyContacts.map((c, i) => (
          <View key={c.id}>
            <View style={styles.contactRow}>
              <Image source={c.avatar} style={styles.contactAvatar} contentFit="cover" accessibilityLabel={`Portrait of ${c.name}`} />
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.cName}>{c.name}</Text>
                <Text style={styles.cRel}>{c.relation} · {c.phone}</Text>
              </View>
              <Ionicons name="call-outline" size={20} color={colors.emergency} />
            </View>
            {i < emergencyContacts.length - 1 && <Divider />}
          </View>
        ))}
        <Button
          label={alertSent ? 'Alert sent to 3 contacts ✓' : 'Send emergency alert + location'}
          icon={alertSent ? 'checkmark-circle' : 'paper-plane'}
          color={alertSent ? colors.success : colors.emergency}
          onPress={() => setAlertSent(true)}
          style={{ marginTop: spacing.md }}
        />
      </Card>

      {/* Guides */}
      <SectionTitle>Voice-guided first aid</SectionTitle>
      <View style={styles.guideGrid}>
        {emergencyGuides.map((g) => (
          <TouchableOpacity key={g.id} style={styles.guideTile} activeOpacity={0.85} onPress={() => setActive(g)}>
            <View style={[styles.guideIcon, { backgroundColor: g.color + '18' }]}>
              <Ionicons name={g.icon as any} size={24} color={g.color} />
            </View>
            <Text style={styles.guideTitle}>{g.title}</Text>
            <Text style={styles.guideSub}>Tap for steps</Text>
          </TouchableOpacity>
        ))}
      </View>

      <GuideModal guide={active} onClose={() => setActive(null)} />
    </Screen>
  );
}

function Info({ label, value, danger }: { label: string; value: string; danger?: boolean }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, danger && { color: colors.emergency, fontWeight: '700' }]}>{value}</Text>
    </View>
  );
}

function Pulse() {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.5)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.parallel([
        Animated.timing(scale, { toValue: 1.8, duration: 1400, easing: Easing.out(Easing.ease), useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0, duration: 1400, easing: Easing.out(Easing.ease), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View style={[styles.pulse, { transform: [{ scale }], opacity }]} />;
}

function GuideModal({ guide, onClose }: { guide: EmergencyGuide | null; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    setStep(0);
    setCount(null);
  }, [guide]);

  useEffect(() => {
    if (count === null) return;
    if (count <= 0) return;
    const t = setTimeout(() => setCount((c) => (c ?? 1) - 1), 500); // 2x speed for demo
    return () => clearTimeout(t);
  }, [count]);

  if (!guide) return null;
  const s = guide.steps[step];

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalWrap}>
        <View style={styles.modalCard}>
          <View style={styles.modalTop}>
            <View style={[styles.mIcon, { backgroundColor: guide.color + '18' }]}>
              <Ionicons name={guide.icon as any} size={22} color={guide.color} />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={styles.mTitle}>{guide.title}</Text>
              <Text style={styles.mStep}>Step {step + 1} of {guide.steps.length}</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={26} color={colors.textMuted} />
            </TouchableOpacity>
          </View>

          <View style={styles.voiceRow}>
            <Ionicons name="volume-high" size={16} color={guide.color} />
            <Text style={[styles.voiceText, { color: guide.color }]}>Speaking aloud…</Text>
          </View>

          <Text style={styles.stepTitle}>{s.title}</Text>
          <Text style={styles.stepDetail}>{s.detail}</Text>

          {s.timed && (
            <View style={styles.timerBox}>
              {count === null ? (
                <Button label={`Start ${guide.id === 'cpr' ? 'compressions' : 'timer'}`} icon="play" color={guide.color} onPress={() => setCount(s.timed!)} />
              ) : (
                <>
                  <Text style={[styles.bigCount, { color: guide.color }]}>{count}</Text>
                  <Text style={styles.countLabel}>
                    {guide.id === 'cpr' ? 'Push to the beat — 100–120/min' : 'seconds — call 911 if it continues'}
                  </Text>
                </>
              )}
            </View>
          )}

          <View style={styles.navRow}>
            <TouchableOpacity
              disabled={step === 0}
              onPress={() => setStep((s) => Math.max(0, s - 1))}
              style={[styles.navBtn, { opacity: step === 0 ? 0.4 : 1 }]}
            >
              <Ionicons name="arrow-back" size={20} color={colors.text} />
              <Text style={styles.navText}>Back</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.call911, { backgroundColor: colors.emergency }]}>
              <Ionicons name="call" size={16} color="#fff" />
              <Text style={styles.call911Text}>911</Text>
            </TouchableOpacity>

            {step < guide.steps.length - 1 ? (
              <TouchableOpacity onPress={() => setStep((s) => s + 1)} style={[styles.navBtn, styles.nextBtn, { backgroundColor: guide.color }]}>
                <Text style={[styles.navText, { color: '#fff' }]}>Next</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={onClose} style={[styles.navBtn, styles.nextBtn, { backgroundColor: colors.success }]}>
                <Text style={[styles.navText, { color: '#fff' }]}>Done</Text>
                <Ionicons name="checkmark" size={20} color="#fff" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  sosCard: { borderRadius: radius.lg, padding: spacing.xl, alignItems: 'center', marginBottom: spacing.md },
  pulseWrap: { width: 96, height: 96, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  pulse: { position: 'absolute', width: 96, height: 96, borderRadius: 48, backgroundColor: '#fff' },
  sosInner: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  sosTitle: { color: '#fff', fontSize: font.h1, fontWeight: '800' },
  sosSub: { color: '#fff', opacity: 0.9, fontSize: font.small, marginTop: 4 },
  voiceHint: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.18)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.pill, marginTop: spacing.lg },
  voiceHintText: { color: '#fff', fontSize: font.small, marginLeft: 6, fontStyle: 'italic' },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  critTitle: { fontSize: font.h3, fontWeight: '700', color: colors.emergency, marginLeft: 6 },
  infoRow: { flexDirection: 'row', paddingVertical: 5 },
  infoLabel: { width: 120, fontSize: font.small, color: colors.textMuted, fontWeight: '600' },
  infoValue: { flex: 1, fontSize: font.small, color: colors.text },
  consent: { fontSize: font.small, color: colors.textMuted, marginBottom: spacing.md, lineHeight: 19 },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  contactAvatar: { width: 46, height: 46, borderRadius: 15, backgroundColor: colors.cardMuted },
  cName: { fontSize: font.body, fontWeight: '700', color: colors.text },
  cRel: { fontSize: font.small, color: colors.textMuted, marginTop: 1 },
  guideGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  guideTile: { width: '48%', backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.lg, marginBottom: spacing.md, alignItems: 'center', shadowColor: colors.foreground, shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 1 },
  guideIcon: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm },
  guideTitle: { fontSize: font.body, fontWeight: '700', color: colors.text },
  guideSub: { fontSize: font.tiny, color: colors.textFaint, marginTop: 2 },
  // modal
  modalWrap: { flex: 1, backgroundColor: 'rgba(20,25,45,0.55)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: colors.card, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: spacing.xl, paddingBottom: 36 },
  modalTop: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  mIcon: { width: 44, height: 44, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  mTitle: { fontSize: font.h2, fontWeight: '800', color: colors.text },
  mStep: { fontSize: font.small, color: colors.textMuted, marginTop: 1 },
  voiceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  voiceText: { fontSize: font.small, fontWeight: '700', marginLeft: 6 },
  stepTitle: { fontSize: font.h3, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },
  stepDetail: { fontSize: font.body, color: colors.textMuted, lineHeight: 22 },
  timerBox: { alignItems: 'center', marginTop: spacing.lg, backgroundColor: colors.bg, borderRadius: radius.md, padding: spacing.lg },
  bigCount: { fontSize: 56, fontWeight: '900' },
  countLabel: { fontSize: font.small, color: colors.textMuted, marginTop: 4 },
  navRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xl, gap: spacing.sm },
  navBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16, borderRadius: radius.md, gap: 4 },
  nextBtn: {},
  navText: { fontSize: font.body, fontWeight: '700', color: colors.text },
  call911: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 18, borderRadius: radius.md, gap: 6 },
  call911Text: { color: '#fff', fontWeight: '800', fontSize: font.body },
});
