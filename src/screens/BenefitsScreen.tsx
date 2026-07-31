import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../components/Typography';
import { Screen, Header, Card, SectionTitle, IconBadge, Badge, Button } from '../components/ui';
import { colors, spacing, radius, font } from '../theme/theme';
import { benefits, financialSnapshot, accessLog, type Benefit } from '../data/appData';

const matchColor: Record<Benefit['match'], string> = {
  'Likely eligible': colors.nutrition,
  'Possibly eligible': colors.transport,
  'Learn more': colors.textFaint,
  'Not eligible': colors.textFaint,
};

const statusLabel: Record<Benefit['status'], string> = {
  not_started: 'Start application',
  in_progress: 'Continue application',
  submitted: 'Submitted ✓',
};

export default function BenefitsScreen({ navigation }: any) {
  const [started, setStarted] = useState<Set<string>>(new Set());
  const money = (n: number) => `$${n.toLocaleString()}`;

  return (
    <Screen>
      <Header title="Financial Navigator" subtitle="Benefits you're likely leaving on the table" onBack={() => navigation.goBack()} />

      <Card style={styles.snapshot}>
        <Text style={styles.snapTitle}>Your caregiving, by the numbers</Text>
        <View style={styles.snapGrid}>
          <SnapStat value={`${financialSnapshot.hoursOfUnpaidCareWeekly} hrs`} label="Unpaid care / week" />
          <SnapStat value={money(financialSnapshot.outOfPocketMonthly)} label="Out-of-pocket / month" />
          <SnapStat value={`up to ${money(financialSnapshot.estAnnualBenefitIfClaimed)}`} label="Est. ceiling if all matched" accent />
          <SnapStat value={`${financialSnapshot.benefitsClaimed}/${financialSnapshot.benefitsAvailable}`} label="Benefits claimed" />
        </View>
      </Card>

      <Card style={styles.why}>
        <IconBadge icon="sparkles" color={colors.coordinator} />
        <Text style={styles.whyText}>
          Based on your care hours, relationship, and state, LumaCare matched you to {benefits.length} real
          program categories — state tax credits, Medicaid Structured Family Caregiving, FMLA, Area Agency on
          Aging respite funding, and VA caregiver support. Eligibility, availability, and payment amounts vary
          by state and program; confirm each match with the program directly before counting on it.
        </Text>
      </Card>

      <SectionTitle>Matched for you</SectionTitle>
      {benefits.filter((b) => b.match !== 'Not eligible').map((b) => (
        <Card key={b.id} style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{b.name}</Text>
              <View style={{ flexDirection: 'row', marginTop: 6, gap: 6 }}>
                <Badge label={b.match} color={matchColor[b.match]} />
                <Badge label={b.category} color={colors.textMuted} soft={colors.cardMuted} />
              </View>
            </View>
            <Text style={styles.est}>{b.est}</Text>
          </View>
          <Text style={styles.why2}>{b.why}</Text>
          <Button
            label={started.has(b.id) ? 'Application opened ✓' : statusLabel[b.status]}
            color={b.status === 'submitted' ? colors.nutrition : colors.coordinator}
            variant={b.status === 'submitted' || started.has(b.id) ? 'outline' : 'default'}
            icon={b.status === 'submitted' || started.has(b.id) ? 'checkmark' : 'document-text'}
            onPress={() => setStarted((current) => new Set(current).add(b.id))}
            style={{ marginTop: spacing.md }}
          />
        </Card>
      ))}

      {benefits.some((b) => b.match === 'Not eligible') && (
        <Text style={styles.disclaimer}>
          Screened out based on your profile: {benefits.filter((b) => b.match === 'Not eligible').map((b) => b.name).join(', ')}.
        </Text>
      )}

      <SectionTitle>Access log</SectionTitle>
      <Card>
        {accessLog.map((a) => (
          <View key={a.id} style={styles.logRow}>
            <Ionicons name="eye-outline" size={15} color={colors.textFaint} />
            <Text style={styles.logText}>
              <Text style={{ fontWeight: '700' }}>{a.who}</Text> · {a.what}
            </Text>
            <Text style={styles.logWhen}>{a.when}</Text>
          </View>
        ))}
      </Card>

      <Text style={styles.disclaimer}>
        Estimates only, not a benefits determination. LumaCare pre-fills applications from your care profile —
        you review and submit. Sensitive fields (SSN, banking) are never stored in plain text, and every view of
        this financial data is logged above so you always know who accessed it and when.
      </Text>
    </Screen>
  );
}

function SnapStat({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <View style={styles.snapStat}>
      <Text style={[styles.snapVal, accent && { color: colors.nutrition }]}>{value}</Text>
      <Text style={styles.snapLbl}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  snapshot: { backgroundColor: colors.coordinatorSoft, borderWidth: 0 },
  snapTitle: { fontSize: font.body, fontWeight: '800', color: colors.text, marginBottom: spacing.md },
  snapGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  snapStat: { width: '46%' },
  snapVal: { fontSize: font.h2, fontWeight: '900', color: colors.text },
  snapLbl: { fontSize: font.tiny, color: colors.textMuted, marginTop: 2 },
  why: { flexDirection: 'row', alignItems: 'center' },
  whyText: { flex: 1, marginLeft: spacing.md, fontSize: font.small, color: colors.text, lineHeight: 19 },
  card: {},
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  name: { fontSize: font.body, fontWeight: '800', color: colors.text },
  est: { fontSize: font.small, fontWeight: '800', color: colors.nutrition, marginLeft: spacing.sm },
  why2: { fontSize: font.small, color: colors.textMuted, marginTop: spacing.sm, lineHeight: 18 },
  disclaimer: { fontSize: font.tiny, color: colors.textFaint, lineHeight: 16, marginTop: spacing.md, textAlign: 'center' },
  logRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, gap: 8 },
  logText: { flex: 1, fontSize: font.small, color: colors.text },
  logWhen: { fontSize: font.tiny, color: colors.textFaint },
});
