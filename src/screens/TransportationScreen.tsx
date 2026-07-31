import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../components/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Header, Card, SectionTitle, Badge, Button, IconBadge, Separator } from '../components/ui';
import { colors, spacing, radius, font, gradients } from '../theme/theme';
import { rides, rideOptions, savedPlaces, patient } from '../data/appData';

export default function TransportationScreen() {
  const [selected, setSelected] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);
  const [wheelchair, setWheelchair] = useState(true);

  const upcoming = rides.filter((r) => r.status !== 'completed');
  const active = rides.find((r) => r.status === 'scheduled');

  return (
    <Screen>
      <Header title="Transportation" subtitle="Getting to care, safely" />

      {/* Live ride tracker */}
      {active && (
        <LinearGradient colors={gradients.transport} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.live}>
          <View style={styles.liveTop}>
            <View style={styles.liveDot} />
            <Text style={styles.liveTag}>RIDE ON THE WAY</Text>
          </View>
          <Text style={styles.liveEta}>{active.eta}</Text>
          <Text style={styles.liveDriver}>{active.driver}</Text>
          <View style={styles.route}>
            <Ionicons name="location" size={16} color="#fff" />
            <Text style={styles.routeText}>{active.from}  →  {active.to}</Text>
          </View>
          <View style={styles.liveBtns}>
            <TouchableOpacity style={styles.liveBtn}>
              <Ionicons name="call" size={16} color="#F97316" />
              <Text style={styles.liveBtnText}>Call driver</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.liveBtn}>
              <Ionicons name="share-social" size={16} color="#F97316" />
              <Text style={styles.liveBtnText}>Share trip</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      )}

      {/* Book a ride */}
      <SectionTitle>Book a ride for {patient.nickname}</SectionTitle>
      <Card>
        <View style={styles.tripRow}>
          <View style={styles.tripDots}>
            <View style={[styles.dot, { backgroundColor: colors.transport }]} />
            <View style={styles.dotLine} />
            <View style={[styles.dot, { backgroundColor: colors.emergency }]} />
          </View>
          <View style={{ flex: 1 }}>
            <TouchableOpacity style={styles.tripField}>
              <Text style={styles.tripLabel}>FROM</Text>
              <Text style={styles.tripValue}>Home · 412 Willow Lane</Text>
            </TouchableOpacity>
            <Separator />
            <TouchableOpacity style={styles.tripField}>
              <Text style={styles.tripLabel}>TO</Text>
              <Text style={styles.tripValue}>Riverside Family Medicine</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Accessibility toggle */}
        <TouchableOpacity style={styles.accToggle} onPress={() => setWheelchair((w) => !w)} activeOpacity={0.7}>
          <Ionicons name="accessibility" size={20} color={colors.transport} />
          <Text style={styles.accText}>Wheelchair-accessible vehicle</Text>
          <View style={[styles.switch, wheelchair && styles.switchOn]}>
            <View style={[styles.knob, wheelchair && styles.knobOn]} />
          </View>
        </TouchableOpacity>
      </Card>

      {/* Ride options */}
      <SectionTitle>Choose a ride</SectionTitle>
      {rideOptions
        .filter((o) => (wheelchair ? o.accessible : true))
        .map((o) => {
          const sel = selected === o.id;
          return (
            <Card
              key={o.id}
              onPress={() => setSelected(o.id)}
              style={[styles.option, sel && { borderWidth: 2, borderColor: colors.transport }]}
            >
              <View style={[styles.optIcon, { backgroundColor: o.color + '18' }]}>
                <Ionicons name={o.icon as any} size={22} color={o.color} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <View style={styles.optTop}>
                  <Text style={styles.optProvider}>{o.provider}</Text>
                  {o.accessible && <Ionicons name="accessibility" size={14} color={colors.transport} />}
                </View>
                <Text style={styles.optLabel}>{o.label}</Text>
                <Text style={styles.optDetail}>{o.detail}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.optPrice}>{o.price}</Text>
                <Text style={styles.optEta}>{o.eta}</Text>
              </View>
            </Card>
          );
        })}

      <Button
        label={booked ? 'Ride booked ✓ Contacts notified' : selected ? 'Confirm ride' : 'Select a ride option'}
        icon={booked ? 'checkmark-circle' : 'car'}
        color={booked ? colors.success : colors.transport}
        onPress={() => selected && setBooked(true)}
        style={{ marginTop: spacing.sm, opacity: selected ? 1 : 0.5 }}
      />

      {/* AI note */}
      <Card style={{ backgroundColor: colors.transportSoft, marginTop: spacing.md }}>
        <View style={styles.rowCenter}>
          <Ionicons name="sparkles" size={16} color={colors.transport} />
          <Text style={styles.aiText}>
            {' '}I auto-scheduled this ride 30 min before the 2:30 appointment and added buffer for his walker.
          </Text>
        </View>
      </Card>

      {/* Upcoming trips */}
      <SectionTitle>Upcoming trips</SectionTitle>
      {upcoming.map((r) => (
        <Card key={r.id} style={styles.tripCard}>
          <IconBadge icon={r.mode === 'accessible' ? 'accessibility' : r.mode === 'carpool' ? 'people' : 'car'} color={colors.transport} />
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={styles.tripCardTitle}>{r.purpose}</Text>
            <Text style={styles.tripCardSub}>{r.when} · to {r.to}</Text>
          </View>
          <Badge
            label={r.status === 'scheduled' ? 'Confirmed' : 'Requested'}
            color={r.status === 'scheduled' ? colors.success : colors.warning}
          />
        </Card>
      ))}

      {/* Saved places */}
      <SectionTitle>Saved places</SectionTitle>
      <Card>
        {savedPlaces.map((p, i) => (
          <View key={p.id}>
            <TouchableOpacity style={styles.placeRow}>
              <View style={styles.placeIcon}>
                <Ionicons name={p.icon as any} size={18} color={colors.transport} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.placeLabel}>{p.label}</Text>
                <Text style={styles.placeAddr}>{p.address}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
            </TouchableOpacity>
            {i < savedPlaces.length - 1 && <Separator />}
          </View>
        ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  live: { borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md },
  liveTop: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff', marginRight: 6 },
  liveTag: { color: '#fff', fontWeight: '800', fontSize: font.tiny, letterSpacing: 0.6 },
  liveEta: { color: '#fff', fontSize: font.h2, fontWeight: '900' },
  liveDriver: { color: '#fff', opacity: 0.95, fontSize: font.body, marginTop: 2 },
  route: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.md, gap: 6 },
  routeText: { color: '#fff', fontSize: font.small, fontWeight: '600' },
  liveBtns: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.lg },
  liveBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: radius.md, paddingVertical: 12, gap: 6 },
  liveBtnText: { color: colors.transport, fontWeight: '700', fontSize: font.small },
  tripRow: { flexDirection: 'row' },
  tripDots: { alignItems: 'center', marginRight: spacing.md, paddingVertical: 14 },
  dot: { width: 12, height: 12, borderRadius: 6 },
  dotLine: { width: 2, flex: 1, backgroundColor: colors.border, marginVertical: 4 },
  tripField: { paddingVertical: 10 },
  tripLabel: { fontSize: font.tiny, fontWeight: '800', color: colors.textFaint, letterSpacing: 0.5 },
  tripValue: { fontSize: font.body, fontWeight: '600', color: colors.text, marginTop: 2 },
  accToggle: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.md, gap: spacing.sm },
  accText: { flex: 1, fontSize: font.body, fontWeight: '600', color: colors.text },
  switch: { width: 46, height: 28, borderRadius: 14, backgroundColor: colors.border, padding: 3, justifyContent: 'center' },
  switchOn: { backgroundColor: colors.transport },
  knob: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff' },
  knobOn: { alignSelf: 'flex-end' },
  option: { flexDirection: 'row', alignItems: 'center' },
  optIcon: { width: 44, height: 44, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  optTop: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  optProvider: { fontSize: font.body, fontWeight: '800', color: colors.text },
  optLabel: { fontSize: font.small, color: colors.text, marginTop: 1 },
  optDetail: { fontSize: font.tiny, color: colors.textFaint, marginTop: 1 },
  optPrice: { fontSize: font.body, fontWeight: '800', color: colors.text },
  optEta: { fontSize: font.tiny, color: colors.textMuted, marginTop: 2 },
  rowCenter: { flexDirection: 'row', alignItems: 'flex-start' },
  aiText: { flex: 1, fontSize: font.small, color: colors.text, lineHeight: 18 },
  tripCard: { flexDirection: 'row', alignItems: 'center' },
  tripCardTitle: { fontSize: font.body, fontWeight: '700', color: colors.text },
  tripCardSub: { fontSize: font.small, color: colors.textMuted, marginTop: 2 },
  placeRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: spacing.md },
  placeIcon: { width: 36, height: 36, borderRadius: 11, backgroundColor: colors.transportSoft, alignItems: 'center', justifyContent: 'center' },
  placeLabel: { fontSize: font.body, fontWeight: '700', color: colors.text },
  placeAddr: { fontSize: font.small, color: colors.textMuted, marginTop: 1 },
});
