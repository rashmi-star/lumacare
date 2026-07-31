import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../components/Typography';
import { Screen, Header, Card, SectionTitle, Badge, Button } from '../components/ui';
import { colors, spacing, radius, font } from '../theme/theme';
import { peerMatches, peerPrompts } from '../data/appData';

export default function PeerScreen({ navigation }: any) {
  const [conversationStarted, setConversationStarted] = useState(false);
  return (
    <Screen>
      <Header title="Caregiver Circle" subtitle="You are not doing this alone" onBack={() => navigation.goBack()} />

      <Card style={styles.why}>
        <Ionicons name="heart" size={22} color={colors.wellness} />
        <Text style={styles.whyText}>
          Matched by situation, not just location — other caregivers navigating dementia, diabetes
          management, or working full-time while caregiving, the same things you're dealing with this week.
        </Text>
      </Card>

      <SectionTitle>Matched to you</SectionTitle>
      {peerMatches.map((p) => (
        <Card key={p.id} style={styles.row}>
          <View style={styles.emojiWrap}>
            <Text style={{ fontSize: 24 }}>{p.avatarEmoji}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Text style={styles.name}>{p.name}</Text>
            <Text style={styles.situation}>{p.situation}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
              {p.sharedTags.map((t) => (
                <Badge key={t} label={t} color={colors.coordinator} />
              ))}
            </View>
            <Text style={styles.active}>{p.lastActive} · {p.distanceMi === 'Online' ? 'Online community' : `${p.distanceMi} mi away`}</Text>
          </View>
          <Ionicons name="chatbubble-ellipses-outline" size={20} color={colors.textFaint} />
        </Card>
      ))}

      <SectionTitle>What people are asking this week</SectionTitle>
      {peerPrompts.map((q) => (
        <Card key={q} style={styles.prompt}>
          <Text style={styles.promptText}>"{q}"</Text>
        </Card>
      ))}

      <Button
        label={conversationStarted ? 'Conversation ready ✓' : 'Start a conversation'}
        color={colors.wellness}
        icon={conversationStarted ? 'checkmark-circle' : 'chatbubbles'}
        variant={conversationStarted ? 'secondary' : 'default'}
        onPress={() => setConversationStarted(true)}
        style={{ marginTop: spacing.md }}
      />

      <Text style={styles.disclaimer}>
        Peer matching is for mutual support, not medical advice — a moderated community, never a
        replacement for your care team.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  why: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.wellnessSoft, borderWidth: 0 },
  whyText: { flex: 1, marginLeft: spacing.md, fontSize: font.small, color: colors.text, lineHeight: 19 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  emojiWrap: { width: 46, height: 46, borderRadius: radius.md, backgroundColor: colors.cardMuted, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: font.body, fontWeight: '800', color: colors.text },
  situation: { fontSize: font.small, color: colors.textMuted, marginTop: 2, lineHeight: 18 },
  active: { fontSize: font.tiny, color: colors.textFaint, marginTop: 6 },
  prompt: {},
  promptText: { fontSize: font.small, color: colors.text, fontStyle: 'italic', lineHeight: 19 },
  disclaimer: { fontSize: font.tiny, color: colors.textFaint, lineHeight: 16, marginTop: spacing.md, textAlign: 'center' },
});
