import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Text } from '../components/Typography';
import { Badge, Button, Card, Header, IconBadge, Screen, SectionTitle } from '../components/ui';
import { caregiver, emergencyContacts, patient } from '../data/appData';
import { colors, font, radius, spacing } from '../theme/theme';

function DetailRow({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.smallIcon}>
        <Ionicons name={icon} size={17} color={colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text selectable style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

export function CareProfileScreen({ navigation }: any) {
  return (
    <Screen>
      <Header title="Care profile" subtitle="Health information at a glance" onBack={() => navigation.goBack()} />

      <Card style={styles.profileHero}>
        <Image source={patient.avatar} style={styles.patientAvatar} contentFit="cover" accessibilityLabel={`Portrait of ${patient.name}`} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{patient.name}</Text>
          <Text style={styles.meta}>{patient.age} years old · {patient.bloodType}</Text>
          <Badge label={`Cared for by ${caregiver.name}`} color={colors.primary} />
        </View>
      </Card>

      <SectionTitle>Care essentials</SectionTitle>
      <Card>
        <DetailRow icon="medical" label="Conditions" value={patient.conditions.join(' · ')} />
        <DetailRow icon="alert-circle" label="Allergies" value={patient.allergies.join(' · ')} />
        <DetailRow icon="walk" label="Mobility" value={patient.mobility} />
        <DetailRow icon="water" label="Hydration goal" value={`${patient.hydrationGoalOz} oz daily`} />
      </Card>

      <SectionTitle>Important note</SectionTitle>
      <Card style={styles.alertCard}>
        <View style={styles.alertIcon}>
          <Ionicons name="warning" size={20} color={colors.emergency} />
        </View>
        <Text selectable style={styles.alertText}>{patient.emergencyNote}</Text>
      </Card>

      <SectionTitle>Primary care</SectionTitle>
      <Card>
        <DetailRow icon="business" label="Doctor" value={patient.primaryDoctor} />
      </Card>
    </Screen>
  );
}

export function ContactsScreen({ navigation }: any) {
  return (
    <Screen>
      <Header title="Emergency contacts" subtitle="People who can help right away" onBack={() => navigation.goBack()} />
      <Card style={styles.infoCard}>
        <Ionicons name="shield-checkmark" size={22} color={colors.primary} />
        <Text style={styles.infoText}>Keep this list current so everyone knows who to call in an urgent situation.</Text>
      </Card>
      {emergencyContacts.map((contact) => (
        <Card key={contact.id} style={styles.contactCard}>
          <Image source={contact.avatar} style={styles.contactAvatar} contentFit="cover" accessibilityLabel={`Portrait of ${contact.name}`} />
          <View style={{ flex: 1 }}>
            <Text style={styles.contactName}>{contact.name}</Text>
            <Text style={styles.contactMeta}>{contact.relation}</Text>
            <Text selectable style={styles.phone}>{contact.phone}</Text>
          </View>
          <Pressable
            onPress={() => Linking.openURL(`tel:${contact.phone.replace(/[^\d+]/g, '')}`)}
            accessibilityRole="button"
            accessibilityLabel={`Call ${contact.name}`}
            style={({ pressed }) => [styles.callButton, pressed && styles.pressed]}
          >
            <Ionicons name="call" size={19} color={colors.white} />
          </Pressable>
        </Card>
      ))}
    </Screen>
  );
}

function SettingRow({
  icon,
  title,
  subtitle,
  value,
  onChange,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingIcon}>
        <Ionicons name={icon} size={19} color={colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingSub}>{subtitle}</Text>
      </View>
      <Switch value={value} onValueChange={onChange} trackColor={{ true: colors.primary }} />
    </View>
  );
}

export function SettingsScreen({ navigation }: any) {
  const [reminders, setReminders] = useState(true);
  const [rideUpdates, setRideUpdates] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(false);

  return (
    <Screen>
      <Header title="Settings" subtitle="Choose how LumaCare supports you" onBack={() => navigation.goBack()} />
      <SectionTitle>Notifications</SectionTitle>
      <Card>
        <SettingRow icon="alarm" title="Medication reminders" subtitle="Alerts when a dose is due" value={reminders} onChange={setReminders} />
        <SettingRow icon="car" title="Ride updates" subtitle="Pickup and arrival notifications" value={rideUpdates} onChange={setRideUpdates} />
        <SettingRow icon="document-text" title="Weekly care summary" subtitle="A Sunday overview of Dad's care" value={weeklySummary} onChange={setWeeklySummary} />
      </Card>
      <SectionTitle>Privacy</SectionTitle>
      <Card>
        <DetailRow icon="lock-closed" label="Health data" value="Stored securely and only shared with your care circle." />
        <DetailRow icon="people" label="Care circle" value="3 family members have access." />
      </Card>
    </Screen>
  );
}

const faqs = [
  ['How does LumaCare use AI?', 'It organizes care information and offers suggestions. It does not replace professional medical advice.'],
  ['Can family members share access?', 'Yes. Add trusted relatives to the care circle and choose what each person can view.'],
  ['What should I do in an emergency?', 'Call local emergency services first, then use Emergency Mode for step-by-step guidance.'],
];

export function HelpScreen({ navigation }: any) {
  return (
    <Screen>
      <Header title="Help & support" subtitle="Answers and assistance when you need it" onBack={() => navigation.goBack()} />
      <Card style={styles.supportHero}>
        <IconBadge icon="chatbubbles" color={colors.coordinator} size={52} />
        <View style={{ flex: 1 }}>
          <Text style={styles.supportTitle}>How can we help?</Text>
          <Text style={styles.supportSub}>Support is available every day, 8 AM–8 PM.</Text>
        </View>
      </Card>
      <View style={styles.actionRow}>
        <Button
          label="Message us"
          icon="chatbubble"
          onPress={() => Linking.openURL('mailto:support@lumacare.app')}
          style={{ flex: 1 }}
        />
        <Button
          label="Call support"
          icon="call"
          variant="outline"
          onPress={() => Linking.openURL('tel:+18005550199')}
          style={{ flex: 1 }}
        />
      </View>
      <SectionTitle>Frequently asked questions</SectionTitle>
      {faqs.map(([question, answer]) => (
        <Card key={question}>
          <Text style={styles.faqQuestion}>{question}</Text>
          <Text selectable style={styles.faqAnswer}>{answer}</Text>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileHero: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  patientAvatar: { width: 64, height: 64, borderRadius: 20, backgroundColor: colors.primarySoft, borderWidth: 2, borderColor: colors.white },
  name: { fontSize: font.h2, fontWeight: '800', color: colors.text },
  meta: { fontSize: font.small, color: colors.textMuted, paddingTop: 2, paddingBottom: spacing.sm },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, paddingVertical: 10 },
  smallIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  detailLabel: { fontSize: font.tiny, fontWeight: '800', color: colors.textFaint, letterSpacing: 0.4, textTransform: 'uppercase' },
  detailValue: { fontSize: font.body, color: colors.text, lineHeight: 21, paddingTop: 2 },
  alertCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: colors.emergencySoft, borderColor: colors.emergency + '33' },
  alertIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  alertText: { flex: 1, marginLeft: spacing.md, color: colors.text, lineHeight: 21, fontWeight: '600' },
  infoCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.primarySoft },
  infoText: { flex: 1, color: colors.textMuted, lineHeight: 19 },
  contactCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  contactAvatar: { width: 50, height: 50, borderRadius: 16, backgroundColor: colors.cardMuted },
  contactName: { fontSize: font.body, fontWeight: '800', color: colors.text },
  contactMeta: { fontSize: font.small, color: colors.textMuted, paddingTop: 1 },
  phone: { fontSize: font.small, color: colors.primary, fontWeight: '700', paddingTop: 3 },
  callButton: { width: 42, height: 42, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.72, transform: [{ scale: 0.96 }] },
  settingRow: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  settingIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  settingTitle: { fontSize: font.body, fontWeight: '700', color: colors.text },
  settingSub: { fontSize: font.small, color: colors.textMuted, paddingTop: 2 },
  supportHero: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg, backgroundColor: colors.coordinatorSoft },
  supportTitle: { fontSize: font.h3, fontWeight: '800', color: colors.text },
  supportSub: { fontSize: font.small, lineHeight: 18, color: colors.textMuted, paddingTop: 3 },
  actionRow: { flexDirection: 'row', gap: spacing.md, paddingBottom: spacing.md },
  faqQuestion: { fontSize: font.body, fontWeight: '800', color: colors.text },
  faqAnswer: { fontSize: font.small, color: colors.textMuted, lineHeight: 19, paddingTop: spacing.sm },
});
