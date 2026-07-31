import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Text } from '../components/Typography';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Header, Card, SectionTitle, Badge, Button, ProgressBar, Separator } from '../components/ui';
import { colors, spacing, radius, font, gradients } from '../theme/theme';
import { meals, substitutions, groceryList as groceryData, hydration, patient } from '../data/appData';

export default function NutritionScreen({ navigation }: any) {
  const [water, setWater] = useState(hydration.current);
  const [grocery, setGrocery] = useState(groceryData);
  const [expanded, setExpanded] = useState<string | null>(meals[0].id);
  const [listSent, setListSent] = useState(false);

  const toggleItem = (id: string) =>
    setGrocery((g) => g.map((it) => (it.id === id ? { ...it, have: !it.have } : it)));
  const need = grocery.filter((g) => !g.have).length;

  return (
    <Screen>
      <Header title="Nutrition & Meals" subtitle={`Tailored to ${patient.nickname}'s health`} onBack={() => navigation.goBack()} />

      {/* Dietary profile */}
      <Card style={{ backgroundColor: colors.nutritionSoft }}>
        <View style={styles.rowCenter}>
          <Ionicons name="shield-checkmark" size={18} color={colors.nutrition} />
          <Text style={styles.profileTitle}>Meals respect his profile</Text>
        </View>
        <View style={styles.chipRow}>
          {['Diabetes', 'Hypertension', 'Lactose intolerance'].map((c) => (
            <Badge key={c} label={c} color={colors.nutrition} />
          ))}
        </View>
      </Card>

      {/* Hydration */}
      <SectionTitle>Hydration</SectionTitle>
      <LinearGradient colors={gradients.nutrition} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hydro}>
        <View style={{ flex: 1 }}>
          <Text style={styles.hydroVal}>{water} <Text style={styles.hydroUnit}>/ {hydration.goal} oz</Text></Text>
          <Text style={styles.hydroSub}>{Math.round((water / hydration.goal) * 100)}% of daily goal</Text>
          <View style={styles.hydroBar}>
            <View style={[styles.hydroFill, { width: `${Math.min(100, (water / hydration.goal) * 100)}%` }]} />
          </View>
        </View>
        <TouchableOpacity style={styles.addWater} onPress={() => setWater((w) => Math.min(hydration.goal, w + 8))}>
          <Ionicons name="water" size={20} color="#16A34A" />
          <Text style={styles.addWaterText}>+8 oz</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Meals */}
      <SectionTitle action={<Text style={styles.kcal}>~1,380 kcal</Text>}>Today's meal plan</SectionTitle>
      {meals.map((m) => {
        const open = expanded === m.id;
        return (
          <Card key={m.id} onPress={() => setExpanded(open ? null : m.id)}>
            <View style={styles.mealHead}>
              <Image source={{ uri: m.image }} style={styles.mealPhoto} contentFit="cover" transition={200} accessibilityLabel={m.name} />
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.mealMeal}>{m.meal.toUpperCase()} · {m.kcal} kcal</Text>
                <Text style={styles.mealName}>{m.name}</Text>
              </View>
              <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={colors.textFaint} />
            </View>
            {open && (
              <View style={{ marginTop: spacing.md }}>
                <View style={styles.chipRow}>
                  {m.tags.map((t) => (
                    <Badge key={t} label={t} color={colors.nutrition} />
                  ))}
                </View>
                <View style={styles.whyBox}>
                  <Ionicons name="sparkles" size={14} color={colors.nutrition} />
                  <Text style={styles.whyText}>{m.reason}</Text>
                </View>
              </View>
            )}
          </Card>
        );
      })}

      {/* Substitutions */}
      <SectionTitle>Smart substitutions</SectionTitle>
      <Card>
        {substitutions.map((s, i) => (
          <View key={i}>
            <View style={styles.subRow}>
              <Text style={styles.subFrom}>{s.from}</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.nutrition} style={{ marginHorizontal: 8 }} />
              <Text style={styles.subTo}>{s.to}</Text>
            </View>
            <Text style={styles.subWhy}>{s.why}</Text>
            {i < substitutions.length - 1 && <Separator />}
          </View>
        ))}
      </Card>

      {/* Grocery */}
      <SectionTitle action={<Text style={styles.kcal}>{need} to buy</Text>}>Grocery list</SectionTitle>
      <Card>
        {grocery.map((g, i) => (
          <TouchableOpacity key={g.id} style={styles.groceryRow} onPress={() => toggleItem(g.id)} activeOpacity={0.7}>
            <Ionicons
              name={g.have ? 'checkbox' : 'square-outline'}
              size={22}
              color={g.have ? colors.nutrition : colors.textFaint}
            />
            <Text style={[styles.groceryItem, g.have && styles.struck]}>{g.item}</Text>
          </TouchableOpacity>
        ))}
        <Button
          label={listSent ? 'List sent to grocery delivery ✓' : 'Send list to grocery delivery'}
          icon={listSent ? 'checkmark-circle' : 'bag-handle'}
          color={colors.nutrition}
          variant={listSent ? 'secondary' : 'outline'}
          onPress={() => setListSent(true)}
          style={{ marginTop: spacing.md }}
        />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  profileTitle: { fontSize: font.body, fontWeight: '700', color: colors.nutrition, marginLeft: 6 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: spacing.sm },
  hydro: { flexDirection: 'row', alignItems: 'center', borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md },
  hydroVal: { color: '#fff', fontSize: font.h1, fontWeight: '900' },
  hydroUnit: { fontSize: font.body, fontWeight: '600', opacity: 0.9 },
  hydroSub: { color: '#fff', opacity: 0.9, fontSize: font.small, marginTop: 2 },
  hydroBar: { height: 8, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 999, marginTop: spacing.md, overflow: 'hidden' },
  hydroFill: { height: '100%', backgroundColor: '#fff', borderRadius: 999 },
  addWater: { backgroundColor: '#fff', borderRadius: radius.md, paddingVertical: 12, paddingHorizontal: 14, alignItems: 'center', marginLeft: spacing.lg },
  addWaterText: { color: colors.nutrition, fontWeight: '800', fontSize: font.small, marginTop: 2 },
  kcal: { fontSize: font.small, fontWeight: '700', color: colors.textMuted },
  mealHead: { flexDirection: 'row', alignItems: 'center' },
  mealPhoto: { width: 56, height: 56, borderRadius: 12, backgroundColor: colors.cardMuted },
  mealMeal: { fontSize: font.tiny, fontWeight: '800', color: colors.nutrition, letterSpacing: 0.4 },
  mealName: { fontSize: font.body, fontWeight: '700', color: colors.text, marginTop: 2 },
  whyBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: colors.nutritionSoft, borderRadius: radius.md, padding: spacing.md, marginTop: spacing.md, gap: 8 },
  whyText: { flex: 1, fontSize: font.small, color: colors.text, lineHeight: 18 },
  subRow: { flexDirection: 'row', alignItems: 'center' },
  subFrom: { fontSize: font.body, color: colors.textMuted, textDecorationLine: 'line-through' },
  subTo: { flex: 1, fontSize: font.body, fontWeight: '700', color: colors.text },
  subWhy: { fontSize: font.tiny, color: colors.textFaint, marginTop: 2 },
  groceryRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: spacing.md },
  groceryItem: { fontSize: font.body, color: colors.text },
  struck: { textDecorationLine: 'line-through', color: colors.textFaint },
});
