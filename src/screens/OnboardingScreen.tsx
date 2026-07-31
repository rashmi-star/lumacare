import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text } from '../components/Typography';
import { Button } from '../components/ui';
import { colors, font, radius, spacing } from '../theme/theme';

type Step = 'welcome' | 'signIn' | 'signUp' | 'setup';

function Brand({ light = false }: { light?: boolean }) {
  return (
    <View style={styles.brandRow}>
      <Text style={[styles.brandName, light && styles.lightText]}>LumaCare</Text>
      <View style={[styles.brandMark, light && styles.brandMarkLight]}>
        <Ionicons name="heart" size={18} color={light ? colors.primary : colors.white} />
      </View>
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  icon,
  secureTextEntry,
  keyboardType,
  autoCapitalize = 'sentences',
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  icon: keyof typeof Ionicons.glyphMap;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  autoCapitalize?: 'none' | 'sentences' | 'words';
}) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.field}>
        <Ionicons name={icon} size={18} color={colors.textFaint} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textFaint}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          style={styles.input}
          accessibilityLabel={label}
        />
      </View>
    </View>
  );
}

export default function OnboardingScreen({
  onComplete,
  forceMobile = false,
}: {
  onComplete: () => void;
  forceMobile?: boolean;
}) {
  const { width } = useWindowDimensions();
  const [step, setStep] = useState<Step>('welcome');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [recipient, setRecipient] = useState('');
  const [relationship, setRelationship] = useState('Parent');
  const [forgotSent, setForgotSent] = useState(false);
  const isWide = !forceMobile && width >= 760;

  if (step === 'welcome') {
    return (
      <View style={styles.welcome}>
        <Image
          source={require('../../assets/features/onboarding-caregiver.png')}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          contentPosition="center"
          accessibilityLabel="A caregiver and her father organizing medication together"
        />
        <LinearGradient
          colors={['rgba(4,45,50,0.04)', 'rgba(4,45,50,0.18)', 'rgba(4,45,50,0.96)']}
          locations={[0.1, 0.48, 1]}
          style={StyleSheet.absoluteFill}
        />
        <SafeAreaView style={styles.welcomeSafe}>
          <Brand light />
          <View style={styles.welcomeCopy}>
            <View style={styles.trustPill}>
              <Ionicons name="shield-checkmark" size={15} color="#DDF7F5" />
              <Text style={styles.trustText}>Private, practical caregiver support</Text>
            </View>
            <Text style={styles.welcomeTitle}>Care feels lighter when everything is in one place.</Text>
            <Text style={styles.welcomeBody}>
              Coordinate medications, appointments, accessible rides, meals, and your own well-being.
            </Text>
            <Button label="Create your care plan" onPress={() => setStep('signUp')} icon="arrow-forward" style={styles.welcomeButton} />
            <Pressable
              onPress={() => setStep('signIn')}
              accessibilityRole="button"
              style={({ pressed }) => [styles.signInLink, pressed && { opacity: 0.7 }]}
            >
              <Text style={styles.signInText}>Already use LumaCare? </Text>
              <Text style={styles.signInStrong}>Sign in</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </View>
    );
  }

  const isSetup = step === 'setup';
  const isSignUp = step === 'signUp';
  const title = isSetup ? 'Who are you caring for?' : isSignUp ? 'Create your account' : 'Welcome back';
  const subtitle = isSetup
    ? 'This personalizes the care plan. You can change it later.'
    : isSignUp
      ? 'Start with the basics—we’ll build the care plan next.'
      : 'Sign in to continue Dad’s care plan.';

  const continueFlow = () => {
    if (isSignUp) setStep('setup');
    else onComplete();
  };
  const canContinue = isSetup
    ? recipient.trim().length > 1
    : isSignUp
      ? name.trim().length > 1 && email.includes('@') && password.length >= 8
      : email.includes('@') && password.length >= 8;

  return (
    <KeyboardAvoidingView behavior={process.env.EXPO_OS === 'ios' ? 'padding' : undefined} style={styles.authRoot}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.authScroll, isWide && styles.authScrollWide]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.authShell, isWide && styles.authShellWide]}>
          <View style={[styles.authVisual, isWide && styles.authVisualWide]}>
            <Image
              source={
                isSetup
                  ? require('../../assets/features/onboarding-caregiver.png')
                  : isSignUp
                    ? require('../../assets/features/sign-up-caregiver.png')
                    : require('../../assets/features/sign-in-caregiver.png')
              }
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              contentPosition="center"
              accessibilityLabel={
                isSetup
                  ? 'A caregiver and her father organizing medication together'
                  : isSignUp
                    ? 'A daughter and father beginning a shared care plan'
                    : 'A caregiver reviewing a care schedule at home'
              }
            />
            <LinearGradient colors={['rgba(4,45,50,0.06)', 'rgba(4,45,50,0.72)']} style={StyleSheet.absoluteFill} />
            <SafeAreaView edges={['top']} style={styles.authVisualSafe}>
              <Pressable
                onPress={() => setStep(isSetup ? 'signUp' : 'welcome')}
                accessibilityRole="button"
                accessibilityLabel="Back"
                style={styles.backButton}
              >
                <Ionicons name="chevron-back" size={21} color={colors.white} />
              </Pressable>
              <Brand light />
            </SafeAreaView>
          </View>

          <View style={styles.form}>
            <Text style={styles.formTitle}>{title}</Text>
            <Text style={styles.formSubtitle}>{subtitle}</Text>

            {isSetup ? (
              <>
                <Field label="Care recipient’s name" value={recipient} onChangeText={setRecipient} placeholder="Robert" icon="person-outline" autoCapitalize="words" />
                <Text style={styles.fieldLabel}>Your relationship</Text>
                <View style={styles.choiceRow}>
                  {['Parent', 'Partner', 'Relative'].map((choice) => {
                    const selected = relationship === choice;
                    return (
                      <Pressable
                        key={choice}
                        onPress={() => setRelationship(choice)}
                        accessibilityRole="radio"
                        accessibilityState={{ checked: selected }}
                        style={[styles.choice, selected && styles.choiceSelected]}
                      >
                        <Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>{choice}</Text>
                      </Pressable>
                    );
                  })}
                </View>
                <View style={styles.setupNote}>
                  <Ionicons name="lock-closed" size={17} color={colors.primary} />
                  <Text style={styles.setupNoteText}>Health details stay private and can be added after setup.</Text>
                </View>
              </>
            ) : (
              <>
                {isSignUp ? (
                  <Field label="Your name" value={name} onChangeText={setName} placeholder="Maya Alvarez" icon="person-outline" autoCapitalize="words" />
                ) : null}
                <Field label="Email" value={email} onChangeText={setEmail} placeholder="maya@example.com" icon="mail-outline" keyboardType="email-address" autoCapitalize="none" />
                <Field label="Password" value={password} onChangeText={setPassword} placeholder="At least 8 characters" icon="lock-closed-outline" secureTextEntry autoCapitalize="none" />
                {!isSignUp ? (
                  <Pressable onPress={() => setForgotSent(true)} accessibilityRole="button" style={styles.forgot}>
                    <Text style={styles.forgotText}>Forgot password?</Text>
                  </Pressable>
                ) : null}
                {forgotSent && !isSignUp ? (
                  <View style={styles.resetNotice} accessibilityLiveRegion="polite">
                    <Ionicons name="checkmark-circle" size={17} color={colors.success} />
                    <Text style={styles.resetNoticeText}>If this email is registered, reset instructions are on the way.</Text>
                  </View>
                ) : null}
              </>
            )}

            <Button
              label={isSetup ? 'Build my care plan' : isSignUp ? 'Continue' : 'Sign in'}
              onPress={continueFlow}
              icon={isSetup ? 'sparkles' : 'arrow-forward'}
              style={styles.primaryButton}
              disabled={!canContinue}
            />

            {!isSetup ? (
              <Pressable
                onPress={() => setStep(isSignUp ? 'signIn' : 'signUp')}
                accessibilityRole="button"
                style={styles.switchLink}
              >
                <Text style={styles.switchText}>
                  {isSignUp ? 'Already have an account? ' : 'New to LumaCare? '}
                  <Text style={styles.switchStrong}>{isSignUp ? 'Sign in' : 'Create an account'}</Text>
                </Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  welcome: { flex: 1, backgroundColor: '#073F46' },
  welcomeSafe: { flex: 1, paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, justifyContent: 'space-between' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandMark: { width: 34, height: 34, borderRadius: radius.md, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  brandMarkLight: { backgroundColor: 'rgba(255,255,255,0.96)' },
  brandName: { fontSize: font.h3, fontWeight: '800', color: colors.text },
  lightText: { color: colors.white },
  welcomeCopy: { width: '100%', maxWidth: 520, alignSelf: 'center', paddingBottom: spacing.lg },
  trustPill: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 11, paddingVertical: 7, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.13)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)' },
  trustText: { color: '#E7FAF8', fontSize: font.tiny, fontWeight: '700' },
  welcomeTitle: { color: colors.white, fontSize: 34, lineHeight: 40, fontWeight: '800', letterSpacing: -0.8, marginTop: spacing.lg },
  welcomeBody: { color: 'rgba(255,255,255,0.84)', fontSize: font.body, lineHeight: 23, marginTop: spacing.md },
  welcomeButton: { marginTop: spacing.xl, backgroundColor: colors.primary },
  signInLink: { minHeight: 44, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: spacing.sm },
  signInText: { color: 'rgba(255,255,255,0.78)', fontSize: font.small },
  signInStrong: { color: colors.white, fontSize: font.small, fontWeight: '800' },
  authRoot: { flex: 1, backgroundColor: colors.bg },
  authScroll: { flexGrow: 1 },
  authScrollWide: { padding: spacing.xl, justifyContent: 'center' },
  authShell: { flex: 1, backgroundColor: colors.card },
  authShellWide: { width: '100%', maxWidth: 900, minHeight: 660, alignSelf: 'center', flexDirection: 'row', borderRadius: radius.xl, overflow: 'hidden', borderWidth: 1, borderColor: colors.border, boxShadow: '0 18px 48px rgba(15,23,42,0.12)' },
  authVisual: { height: 244, backgroundColor: colors.primary },
  authVisualWide: { width: '46%', height: '100%' },
  authVisualSafe: { flex: 1, padding: spacing.lg, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  backButton: { width: 40, height: 40, borderRadius: radius.md, backgroundColor: 'rgba(5,47,52,0.48)', alignItems: 'center', justifyContent: 'center' },
  form: { width: '100%', maxWidth: 500, alignSelf: 'center', padding: spacing.xl, paddingBottom: 48 },
  formTitle: { fontSize: font.h1, lineHeight: 36, fontWeight: '800', color: colors.text, letterSpacing: -0.6 },
  formSubtitle: { fontSize: font.small, lineHeight: 20, color: colors.textMuted, marginTop: spacing.sm, marginBottom: spacing.xl },
  fieldGroup: { marginBottom: spacing.lg },
  fieldLabel: { fontSize: font.small, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  field: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: spacing.lg, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.card },
  input: { flex: 1, height: 50, fontSize: font.body, color: colors.text, outlineStyle: 'none' } as any,
  forgot: { alignSelf: 'flex-end', minHeight: 36, justifyContent: 'center', marginTop: -spacing.sm },
  forgotText: { fontSize: font.small, fontWeight: '700', color: colors.primary },
  resetNotice: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, borderRadius: radius.md, backgroundColor: '#F0FDF4', marginTop: spacing.sm },
  resetNoticeText: { flex: 1, fontSize: font.tiny, lineHeight: 17, color: colors.textMuted },
  primaryButton: { marginTop: spacing.lg },
  switchLink: { minHeight: 48, alignItems: 'center', justifyContent: 'center', marginTop: spacing.sm },
  switchText: { color: colors.textMuted, fontSize: font.small },
  switchStrong: { color: colors.primary, fontWeight: '800' },
  choiceRow: { flexDirection: 'row', gap: spacing.sm },
  choice: { flex: 1, minHeight: 46, borderRadius: radius.md, borderWidth: 1, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.card },
  choiceSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  choiceText: { fontSize: font.small, fontWeight: '700', color: colors.textMuted },
  choiceTextSelected: { color: colors.primary },
  setupNote: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radius.md, padding: spacing.md, marginTop: spacing.xl, backgroundColor: colors.primarySoft },
  setupNoteText: { flex: 1, fontSize: font.tiny, lineHeight: 17, color: colors.textMuted },
});
