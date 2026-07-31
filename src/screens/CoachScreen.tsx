import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../components/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Header, Card, SectionTitle, Badge, ProgressBar } from '../components/ui';
import { LessonVideo } from '../components/LessonVideo';
import { colors, spacing, radius, font, gradients, shadow } from '../theme/theme';
import { lessons, Lesson } from '../data/appData';

const categories = ['All', 'Mobility', 'Dementia care', 'Daily care', 'Medication'];

export default function CoachScreen({ navigation }: any) {
  const [cat, setCat] = useState('All');
  const [active, setActive] = useState<Lesson | null>(null);

  const filtered = cat === 'All' ? lessons : lessons.filter((l) => l.category === cat);
  const featured = lessons[0];
  const inProgress = lessons.filter((l) => l.progress > 0 && l.progress < 1);

  return (
    <Screen>
      <Header title="Care Coach" subtitle="On-demand video lessons" onBack={() => navigation.goBack()} />

      {/* Ask AI banner */}
      <LinearGradient colors={gradients.coach} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.ask}>
        <View style={styles.askIcon}>
          <Ionicons name="sparkles" size={20} color="#fff" />
        </View>
        <View style={{ flex: 1, marginLeft: spacing.md }}>
          <Text style={styles.askTitle}>Ask the Care Coach anything</Text>
          <Text style={styles.askSub}>“How do I safely move Dad to his wheelchair?”</Text>
        </View>
        <View style={styles.micBtn}>
          <Ionicons name="mic" size={20} color={colors.coach} />
        </View>
      </LinearGradient>

      {/* Featured video */}
      <SectionTitle>Featured lesson</SectionTitle>
      <TouchableOpacity activeOpacity={0.9} onPress={() => setActive(featured)} style={styles.featured}>
        <Image source={{ uri: featured.image }} style={styles.featuredImg} />
        <LinearGradient colors={['transparent', 'rgba(15,23,42,0.85)']} style={styles.featuredOverlay}>
          <View style={styles.playCircle}>
            <Ionicons name="play" size={26} color="#fff" />
          </View>
          <View style={styles.featuredMeta}>
            <Badge label={featured.category} color="#fff" soft="rgba(255,255,255,0.25)" />
            <Text style={styles.featuredTitle}>{featured.title}</Text>
            <View style={styles.rowCenter}>
              <Ionicons name="play-circle" size={14} color="#fff" />
              <Text style={styles.featuredDur}>{featured.duration} video · narrated</Text>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* Continue learning */}
      {inProgress.length > 0 && (
        <>
          <SectionTitle>Continue learning</SectionTitle>
          {inProgress.map((l) => (
            <Card key={l.id} onPress={() => setActive(l)} style={styles.contRow}>
              <Image source={{ uri: l.image }} style={styles.contThumb} />
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.lessonTitle} numberOfLines={2}>{l.title}</Text>
                <View style={{ marginTop: 8 }}>
                  <ProgressBar value={l.progress} color={l.color} />
                </View>
                <Text style={styles.progressTxt}>{Math.round(l.progress * 100)}% complete</Text>
              </View>
            </Card>
          ))}
        </>
      )}

      {/* Categories */}
      <SectionTitle>Browse lessons</SectionTitle>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
        {categories.map((c) => (
          <TouchableOpacity
            key={c}
            onPress={() => setCat(c)}
            style={[styles.catChip, cat === c && { backgroundColor: colors.coach, borderColor: colors.coach }]}
          >
            <Text style={[styles.catText, cat === c && { color: '#fff' }]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {filtered.map((l) => (
        <Card key={l.id} onPress={() => setActive(l)} style={styles.lessonCard}>
          <View style={styles.thumbWrap}>
            <Image source={{ uri: l.image }} style={styles.lessonThumb} />
            <View style={styles.thumbPlay}>
              <Ionicons name="play" size={14} color="#fff" />
            </View>
          </View>
          <View style={{ flex: 1, marginLeft: spacing.md }}>
            <Badge label={l.category} color={l.color} />
            <Text style={styles.lessonTitle} numberOfLines={2}>{l.title}</Text>
            <View style={styles.lessonMeta}>
              <Ionicons name="time-outline" size={13} color={colors.textMuted} />
              <Text style={styles.lessonMetaTxt}>{l.duration}</Text>
              {l.progress === 1 && (
                <>
                  <Ionicons name="checkmark-circle" size={13} color={colors.success} style={{ marginLeft: 10 }} />
                  <Text style={[styles.lessonMetaTxt, { color: colors.success }]}>Completed</Text>
                </>
              )}
            </View>
          </View>
        </Card>
      ))}

      <LessonModal lesson={active} onClose={() => setActive(null)} />
    </Screen>
  );
}

function LessonModal({ lesson, onClose }: { lesson: Lesson | null; onClose: () => void }) {
  const [step, setStep] = useState(0);
  React.useEffect(() => setStep(0), [lesson]);
  if (!lesson) return null;
  const last = step === lesson.steps.length - 1;

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalWrap}>
        <View style={styles.modalCard}>
          {/* Real video player */}
          <View style={styles.videoBox}>
            <LessonVideo key={lesson.video} uri={lesson.video} />
            <TouchableOpacity style={styles.closeVideo} onPress={onClose}>
              <Ionicons name="close" size={22} color="#fff" />
            </TouchableOpacity>
            <View style={styles.lessonTag}>
              <Text style={styles.lessonTagText}>GUIDED LESSON</Text>
            </View>
          </View>

          <ScrollView contentContainerStyle={{ padding: spacing.xl, paddingTop: spacing.lg }}>
            <Badge label={lesson.category} color={lesson.color} />
            <Text style={styles.mTitle}>{lesson.title}</Text>
            <Text style={styles.mCat}>{lesson.duration} · AI-narrated · {lesson.steps.length} steps</Text>

            <View style={styles.voiceRow}>
              <Ionicons name="volume-high" size={16} color={lesson.color} />
              <Text style={[styles.voiceText, { color: lesson.color }]}>
                Step {step + 1} of {lesson.steps.length}
              </Text>
            </View>
            <Text style={styles.stepDetail}>{lesson.steps[step]}</Text>

            <View style={styles.dots}>
              {lesson.steps.map((_, i) => (
                <View key={i} style={[styles.dot, { backgroundColor: i <= step ? lesson.color : colors.borderStrong }]} />
              ))}
            </View>

            <View style={styles.navRow}>
              <TouchableOpacity
                disabled={step === 0}
                onPress={() => setStep((s) => Math.max(0, s - 1))}
                style={[styles.navBtn, { opacity: step === 0 ? 0.4 : 1 }]}
              >
                <Ionicons name="arrow-back" size={20} color={colors.text} />
                <Text style={styles.navText}>Back</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => (last ? onClose() : setStep((s) => s + 1))}
                style={[styles.navBtn, { backgroundColor: last ? colors.success : lesson.color, paddingHorizontal: 24 }]}
              >
                <Text style={[styles.navText, { color: '#fff' }]}>{last ? 'Finish lesson' : 'Next step'}</Text>
                <Ionicons name={last ? 'checkmark' : 'arrow-forward'} size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  ask: { flexDirection: 'row', alignItems: 'center', borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md },
  askIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  askTitle: { color: '#fff', fontWeight: '800', fontSize: font.body },
  askSub: { color: '#fff', opacity: 0.9, fontSize: font.small, marginTop: 2, fontStyle: 'italic' },
  micBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  // featured
  featured: { borderRadius: radius.lg, overflow: 'hidden', marginBottom: spacing.md, height: 200, ...shadow.card },
  featuredImg: { width: '100%', height: '100%', position: 'absolute' },
  featuredOverlay: { flex: 1, justifyContent: 'flex-end', padding: spacing.lg },
  playCircle: { position: 'absolute', top: '38%', alignSelf: 'center', width: 56, height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.28)', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'rgba(255,255,255,0.7)' },
  featuredMeta: {},
  featuredTitle: { color: '#fff', fontSize: font.h2, fontWeight: '800', marginTop: spacing.sm, letterSpacing: -0.3 },
  featuredDur: { color: '#fff', opacity: 0.9, fontSize: font.small, marginLeft: 4, marginTop: 4 },
  rowCenter: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  // continue
  contRow: { flexDirection: 'row', alignItems: 'center' },
  contThumb: { width: 76, height: 76, borderRadius: radius.md },
  progressTxt: { fontSize: font.tiny, color: colors.textMuted, marginTop: 6 },
  // categories
  catScroll: { marginBottom: spacing.md, marginHorizontal: -2 },
  catChip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: radius.pill, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.borderStrong, marginRight: 8 },
  catText: { fontSize: font.small, fontWeight: '700', color: colors.textMuted },
  // lesson card
  lessonCard: { flexDirection: 'row', alignItems: 'center' },
  thumbWrap: { width: 84, height: 84, borderRadius: radius.md, overflow: 'hidden' },
  lessonThumb: { width: '100%', height: '100%' },
  thumbPlay: { position: 'absolute', top: '50%', left: '50%', marginLeft: -14, marginTop: -14, width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(15,23,42,0.55)', alignItems: 'center', justifyContent: 'center' },
  lessonTitle: { fontSize: font.body, fontWeight: '700', color: colors.text, marginTop: 5 },
  lessonMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 5, gap: 4 },
  lessonMetaTxt: { fontSize: font.tiny, color: colors.textMuted },
  // modal
  modalWrap: { flex: 1, backgroundColor: 'rgba(15,23,42,0.6)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: colors.card, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, overflow: 'hidden', maxHeight: '92%' },
  videoBox: { width: '100%', height: 220, backgroundColor: '#000' },
  closeVideo: { position: 'absolute', top: 14, right: 14, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(15,23,42,0.55)', alignItems: 'center', justifyContent: 'center' },
  lessonTag: { position: 'absolute', top: 16, left: 16, backgroundColor: 'rgba(15,23,42,0.6)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  lessonTagText: { color: '#fff', fontSize: 9, fontWeight: '800', letterSpacing: 0.6 },
  mTitle: { fontSize: font.h2, fontWeight: '800', color: colors.text, marginTop: spacing.sm, letterSpacing: -0.3 },
  mCat: { fontSize: font.small, color: colors.textMuted, marginTop: 3 },
  voiceRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.lg, marginBottom: spacing.sm },
  voiceText: { fontSize: font.small, fontWeight: '700', marginLeft: 6 },
  stepDetail: { fontSize: font.h3, color: colors.text, lineHeight: 25, fontWeight: '500' },
  dots: { flexDirection: 'row', gap: 6, marginTop: spacing.lg },
  dot: { flex: 1, height: 5, borderRadius: 3 },
  navRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xl },
  navBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, paddingHorizontal: 16, borderRadius: radius.md, gap: 6 },
  navText: { fontSize: font.body, fontWeight: '700', color: colors.text },
});
