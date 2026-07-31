import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../components/Typography';
import { Screen, Header, Card, SectionTitle, Badge, Button, IconBadge, Separator } from '../components/ui';
import { colors, spacing, radius, font } from '../theme/theme';
import {
  medications as medsData,
  todaySchedule as scheduleData,
  appointments,
  observations as obsData,
  doctorSummary,
} from '../data/appData';

const typeMeta: Record<string, { icon: string; color: string }> = {
  med: { icon: 'medkit', color: colors.emergency },
  meal: { icon: 'restaurant', color: colors.nutrition },
  appt: { icon: 'business', color: colors.primary },
  therapy: { icon: 'fitness', color: colors.wellness },
  ride: { icon: 'car', color: colors.transport },
  care: { icon: 'hand-left', color: colors.coach },
};

export default function CoordinatorScreen() {
  const [schedule, setSchedule] = useState(scheduleData);
  const [meds, setMeds] = useState(medsData);
  const [obs, setObs] = useState(obsData);
  const [note, setNote] = useState('');
  const [showSummary, setShowSummary] = useState(false);

  const toggle = (id: string) =>
    setSchedule((s) => s.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));
  const toggleMed = (id: string) =>
    setMeds((m) => m.map((it) => (it.id === id ? { ...it, taken: !it.taken } : it)));

  const takenCount = meds.filter((m) => m.taken).length;

  return (
    <Screen>
      <Header title="Care Plan" subtitle="Organized by your AI coordinator" />

      {/* Medication tracker */}
      <SectionTitle action={<Text style={styles.count}>{takenCount}/{meds.length} taken</Text>}>
        Medications
      </SectionTitle>
      <Card>
        {meds.map((m, i) => (
          <View key={m.id}>
            <TouchableOpacity style={styles.medRow} activeOpacity={0.7} onPress={() => toggleMed(m.id)}>
              <View style={[styles.medDot, { backgroundColor: m.color }]} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.medName, m.taken && styles.struck]}>{m.name} · {m.dose}</Text>
                <Text style={styles.medMeta}>
                  {m.time}{m.withFood ? ' · with food' : ''}
                </Text>
              </View>
              <Ionicons
                name={m.taken ? 'checkmark-circle' : 'ellipse-outline'}
                size={26}
                color={m.taken ? colors.success : colors.textFaint}
              />
            </TouchableOpacity>
            {i < meds.length - 1 && <Separator />}
          </View>
        ))}
      </Card>

      {/* Today's schedule */}
      <SectionTitle>Today's schedule</SectionTitle>
      <Card>
        {schedule.map((it, i) => {
          const meta = typeMeta[it.type];
          return (
            <View key={it.id}>
              <TouchableOpacity style={styles.schedRow} activeOpacity={0.7} onPress={() => toggle(it.id)}>
                <Text style={styles.schedTime}>{it.time}</Text>
                <View style={[styles.schedIcon, { backgroundColor: meta.color + '18' }]}>
                  <Ionicons name={meta.icon as any} size={16} color={meta.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.schedTitle, it.done && styles.struck]}>{it.title}</Text>
                  <Text style={styles.schedSub}>{it.subtitle}</Text>
                </View>
                <Ionicons
                  name={it.done ? 'checkmark-circle' : 'ellipse-outline'}
                  size={22}
                  color={it.done ? colors.success : colors.textFaint}
                />
              </TouchableOpacity>
              {i < schedule.length - 1 && <Separator />}
            </View>
          );
        })}
      </Card>

      {/* Appointments */}
      <SectionTitle>Upcoming appointments</SectionTitle>
      {appointments.map((a) => (
        <Card key={a.id} style={styles.apptCard}>
          <IconBadge icon="calendar" color={colors.primary} />
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={styles.apptDate}>{a.date}</Text>
            <Text style={styles.apptTitle}>{a.title}</Text>
            <Text style={styles.apptLoc}>{a.location}</Text>
          </View>
          {a.needsRide && <Badge label="Ride booked" color={colors.transport} />}
        </Card>
      ))}

      {/* Daily observations */}
      <SectionTitle>Daily observations</SectionTitle>
      <Card>
        <View style={styles.noteInputRow}>
          <Ionicons name="mic-outline" size={20} color={colors.coordinator} />
          <TouchableOpacity
            style={styles.noteFake}
            onPress={() => {
              const text = 'Ate less than usual and seemed more tired.';
              setObs((o) => [{ id: 'n' + Date.now(), time: 'Just now', note: text, flagged: true }, ...o]);
            }}
          >
            <Text style={styles.notePlaceholder}>
              {note || 'Tap to log an observation (voice or text)…'}
            </Text>
          </TouchableOpacity>
        </View>
        <Separator />
        {obs.map((o, i) => (
          <View key={o.id} style={styles.obsRow}>
            {o.flagged && <View style={styles.flag} />}
            <View style={{ flex: 1 }}>
              <Text style={styles.obsNote}>{o.note}</Text>
              <Text style={styles.obsTime}>{o.time}</Text>
            </View>
          </View>
        ))}
      </Card>

      {/* AI doctor summary */}
      <Card style={{ backgroundColor: colors.primarySoft }}>
        <View style={styles.rowCenter}>
          <Ionicons name="sparkles" size={18} color={colors.primary} />
          <Text style={styles.aiTitle}>AI doctor-ready summary</Text>
        </View>
        <Text style={styles.aiSub}>
          I've turned this week's observations into a summary for {doctorSummary.title.split('for ')[1]}.
        </Text>
        {!showSummary ? (
          <Button label="Generate summary" icon="document-text" color={colors.primary} onPress={() => setShowSummary(true)} style={{ marginTop: spacing.md }} />
        ) : (
          <View style={{ marginTop: spacing.md }}>
            <Text style={styles.sumHead}>Key points ({doctorSummary.period})</Text>
            {doctorSummary.bullets.map((b, i) => (
              <View key={i} style={styles.bullet}>
                <View style={styles.bulletDot} />
                <Text style={styles.bulletText}>{b}</Text>
              </View>
            ))}
            <Text style={[styles.sumHead, { marginTop: spacing.md }]}>Questions to ask</Text>
            {doctorSummary.questions.map((q, i) => (
              <View key={i} style={styles.bullet}>
                <Ionicons name="help-circle" size={16} color={colors.primary} style={{ marginTop: 1 }} />
                <Text style={styles.bulletText}>{q}</Text>
              </View>
            ))}
          </View>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  count: { fontSize: font.small, fontWeight: '700', color: colors.textMuted },
  medRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  medDot: { width: 10, height: 10, borderRadius: 5, marginRight: spacing.md },
  medName: { fontSize: font.body, fontWeight: '700', color: colors.text },
  medMeta: { fontSize: font.small, color: colors.textMuted, marginTop: 1 },
  struck: { textDecorationLine: 'line-through', color: colors.textFaint },
  schedRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  schedTime: { width: 62, fontSize: font.tiny, fontWeight: '700', color: colors.textMuted },
  schedIcon: { width: 30, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  schedTitle: { fontSize: font.body, fontWeight: '600', color: colors.text },
  schedSub: { fontSize: font.small, color: colors.textMuted, marginTop: 1 },
  apptCard: { flexDirection: 'row', alignItems: 'center' },
  apptDate: { fontSize: font.tiny, fontWeight: '700', color: colors.primary },
  apptTitle: { fontSize: font.body, fontWeight: '700', color: colors.text, marginTop: 2 },
  apptLoc: { fontSize: font.small, color: colors.textMuted, marginTop: 1 },
  noteInputRow: { flexDirection: 'row', alignItems: 'center' },
  noteFake: { flex: 1, marginLeft: spacing.sm },
  notePlaceholder: { fontSize: font.body, color: colors.textFaint },
  obsRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 6 },
  flag: { width: 4, height: '80%', borderRadius: 2, backgroundColor: colors.warning, marginRight: spacing.md, marginTop: 2 },
  obsNote: { fontSize: font.body, color: colors.text },
  obsTime: { fontSize: font.tiny, color: colors.textFaint, marginTop: 2 },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  aiTitle: { fontSize: font.h3, fontWeight: '700', color: colors.primary, marginLeft: 6 },
  aiSub: { fontSize: font.body, color: colors.text, marginTop: spacing.sm, lineHeight: 20 },
  sumHead: { fontSize: font.small, fontWeight: '800', color: colors.text, marginBottom: spacing.sm, textTransform: 'uppercase', letterSpacing: 0.4 },
  bullet: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.sm, gap: 8 },
  bulletDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.primary, marginTop: 7 },
  bulletText: { flex: 1, fontSize: font.body, color: colors.text, lineHeight: 20 },
});
