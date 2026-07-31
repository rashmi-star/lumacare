import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../components/Typography';
import { Screen, Header, Card, SectionTitle, IconBadge, Badge, Button, PhotoBanner } from '../components/ui';
import { colors, spacing, radius, font } from '../theme/theme';
import { backupCaregivers, respiteBookings, respiteNeed, burnoutAlert, type BackupCaregiver } from '../data/appData';
import { rankMatches } from '../lib/respiteMatchLogic';

const typeColor: Record<BackupCaregiver['type'], string> = {
  'Family/community volunteer': colors.nutrition,
  'Vetted respite worker': colors.coordinator,
  'Agency (licensed)': colors.wellness,
};

const outcomeLabel: Record<string, string> = {
  strong_match: 'Matched for this need',
  skill_only: 'Has the skill, not available this window',
  availability_only: 'Available, but no matching skill',
  no_match: 'No strong match',
};

export default function RespiteScreen({ navigation }: any) {
  const [booked, setBooked] = useState<string | null>(null);

  // Real computed matches against Robert's actual need (dementia care +
  // mobility transfers, Thu 9am-1pm) — not a static card list. Caregivers
  // that only satisfy one dimension (skill OR availability, not both) are
  // shown lower and labeled as a partial match rather than presented as an
  // equal recommendation.
  const matches = rankMatches(respiteNeed, backupCaregivers);
  const byId = new Map(backupCaregivers.map((c) => [c.id, c]));

  return (
    <Screen>
      <Header title="Backup Care" subtitle="Book someone you trust — before you hit empty" onBack={() => navigation.goBack()} />
      <PhotoBanner
        source={require('../../assets/lumacare-splash.png')}
        title="Trusted care. Real breathing room."
        subtitle="Choose vetted support that fits Dad's needs and your schedule."
        imagePosition="center"
      />

      <Card style={styles.why}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <IconBadge icon="sparkles" color={colors.wellness} />
          <Text style={styles.whyText}>
            LumaCare flagged rising burnout risk this week (
            {burnoutAlert.signals.length} signals). Booking even a few hours of backup care is one of the
            strongest predictors of a caregiver staying healthy long-term.
          </Text>
        </View>
      </Card>

      {respiteBookings.length > 0 && (
        <>
          <SectionTitle>Your history</SectionTitle>
          {respiteBookings.map((b) => (
            <Card key={b.id} style={styles.historyRow}>
              <Ionicons name="checkmark-circle" size={20} color={colors.nutrition} />
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.historyWith}>{b.with}</Text>
                <Text style={styles.historyWhen}>{b.when}</Text>
              </View>
              <Text style={styles.historyNote}>{b.note}</Text>
            </Card>
          ))}
        </>
      )}

      <SectionTitle>
        Matched for {respiteNeed.day} {respiteNeed.startHour}:00–{respiteNeed.endHour}:00 · {respiteNeed.requiredSkills.join(' + ')}
      </SectionTitle>
      {matches.map((m) => {
        const c = byId.get(m.caregiverId) as BackupCaregiver;
        const isStrong = m.outcome === 'strong_match';
        return (
          <Card key={c.id} style={[styles.card, !isStrong && styles.cardWeak]}>
            <View style={styles.row}>
              <View style={styles.emojiWrap}>
                <Text style={{ fontSize: 26 }}>{c.avatarEmoji}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.name}>{c.name}</Text>
                <Badge label={c.type} color={typeColor[c.type]} />
                <Badge label={outcomeLabel[m.outcome]} color={isStrong ? colors.wellness : colors.textFaint} />
                <Text style={styles.meta}>
                  {c.rating.toFixed(1)} ★ {c.reviews > 0 ? `(${c.reviews})` : ''} · {c.distanceMi} mi · {c.hourlyRate}
                </Text>
                <Text style={styles.specialties}>{c.specialties.join(' · ')}</Text>
                <Text style={styles.avail}>Why: {m.reason}</Text>
              </View>
            </View>
            <Button
              label={booked === c.id ? 'Requested ✓' : isStrong ? 'Request this time' : 'Request anyway'}
              color={typeColor[c.type]}
              variant={booked === c.id || !isStrong ? 'outline' : 'default'}
              icon={booked === c.id ? 'checkmark' : 'calendar'}
              onPress={() => setBooked(c.id)}
              style={{ marginTop: spacing.md }}
            />
          </Card>
        );
      })}

      <Text style={styles.disclaimer}>
        Vetted respite workers and agencies are background-checked and licensed where required. Community
        volunteers are people already in your care circle — LumaCare never places you with a stranger without
        a verification badge.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  why: { backgroundColor: colors.wellnessSoft, borderWidth: 0 },
  whyText: { flex: 1, marginLeft: spacing.md, fontSize: font.small, color: colors.text, lineHeight: 19 },
  historyRow: { flexDirection: 'row', alignItems: 'center' },
  historyWith: { fontSize: font.body, fontWeight: '700', color: colors.text },
  historyWhen: { fontSize: font.small, color: colors.textMuted, marginTop: 2 },
  historyNote: { fontSize: font.tiny, color: colors.textFaint, maxWidth: 100, textAlign: 'right' },
  card: {},
  cardWeak: { opacity: 0.6 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  emojiWrap: { width: 52, height: 52, borderRadius: radius.md, backgroundColor: colors.cardMuted, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: font.body, fontWeight: '800', color: colors.text, marginBottom: 4 },
  meta: { fontSize: font.small, color: colors.textMuted, marginTop: 6 },
  specialties: { fontSize: font.small, color: colors.text, marginTop: 4 },
  avail: { fontSize: font.tiny, color: colors.textFaint, marginTop: 4 },
  disclaimer: { fontSize: font.tiny, color: colors.textFaint, lineHeight: 16, marginTop: spacing.md, textAlign: 'center' },
});
