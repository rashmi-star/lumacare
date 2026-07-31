import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Circle, Path, Rect, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { Text } from './Typography';
import { colors, spacing, radius, font } from '../theme/theme';

/** Circular progress ring with a value + label in the center (reference "Steps / Kcal" rings). */
export function Ring({
  value,
  size = 108,
  stroke = 11,
  color = colors.primary,
  track = colors.primarySoft,
  big,
  label,
}: {
  value: number; // 0..1
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  big: string;
  label: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={c * (1 - clamped)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <Text style={{ fontSize: 22, fontWeight: '800', color: colors.text }}>{big}</Text>
      <Text style={{ fontSize: font.tiny, color: colors.textMuted, marginTop: 1 }}>{label}</Text>
    </View>
  );
}

/** Daily / Weekly / Monthly style segmented control. */
export function Segmented({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <View style={styles.segment}>
      {options.map((o) => {
        const active = o === value;
        return (
          <TouchableOpacity
            key={o}
            style={[styles.segItem, active && styles.segItemActive]}
            onPress={() => onChange(o)}
            activeOpacity={0.8}
          >
            <Text style={[styles.segText, active && styles.segTextActive]}>{o}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/** Vitals row: icon + label, then two arrow-prefixed readings (reference "Heart Rate / Sugar Level"). */
export function StatRow({
  icon,
  iconColor = colors.primary,
  label,
  low,
  lowNote,
  high,
  highNote,
  highColor = colors.textMuted,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  label: string;
  low: string;
  lowNote: string;
  high: string;
  highNote: string;
  highColor?: string;
}) {
  return (
    <View style={styles.statRow}>
      <View style={[styles.statIcon, { backgroundColor: iconColor + '18' }]}>
        <Ionicons name={icon} size={16} color={iconColor} />
      </View>
      <Text style={styles.statLabel}>{label}</Text>
      <View style={styles.statReading}>
        <Ionicons name="arrow-down" size={13} color={colors.textFaint} />
        <Text style={styles.statVal}>{low}</Text>
        <Text style={styles.statNote}>{lowNote}</Text>
      </View>
      <View style={styles.statReading}>
        <Ionicons name="arrow-up" size={13} color={highColor} />
        <Text style={styles.statVal}>{high}</Text>
        <Text style={[styles.statNote, { color: highColor }]}>{highNote}</Text>
      </View>
    </View>
  );
}

/** Simple bar chart (reference "Today's Steps"). */
export function MiniBars({
  data,
  color = colors.primary,
  height = 90,
  highlight,
}: {
  data: number[];
  color?: string;
  height?: number;
  highlight?: number;
}) {
  const max = Math.max(...data, 1);
  return (
    <View style={[styles.bars, { height }]}>
      {data.map((v, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            marginHorizontal: 2,
            height: Math.max(4, (v / max) * height),
            backgroundColor: i === highlight ? color : color + '2E',
            borderRadius: 6,
          }}
        />
      ))}
    </View>
  );
}

/** Simple smooth line chart (reference "Calories Per Day"). */
export function MiniLine({
  data,
  color = colors.primary,
  height = 90,
  width = 300,
}: {
  data: number[];
  color?: string;
  height?: number;
  width?: number;
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);
  const pts = data.map((v, i) => [i * stepX, height - 8 - ((v - min) / range) * (height - 16)]);
  const line = pts.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`)).join(' ');
  const area = `${line} L ${width} ${height} L 0 ${height} Z`;
  const last = pts[pts.length - 1];
  return (
    <Svg width={width} height={height}>
      <Defs>
        <SvgGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={color} stopOpacity={0.22} />
          <Stop offset="1" stopColor={color} stopOpacity={0.02} />
        </SvgGradient>
      </Defs>
      <Path d={area} fill="url(#lineFill)" />
      <Path d={line} stroke={color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx={last[0]} cy={last[1]} r={5} fill={color} stroke="#fff" strokeWidth={2} />
    </Svg>
  );
}

const styles = StyleSheet.create({
  segment: { flexDirection: 'row', backgroundColor: colors.cardMuted, borderRadius: radius.pill, padding: 4 },
  segItem: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: radius.pill },
  segItemActive: { backgroundColor: colors.card, ...{ shadowColor: '#0B5E68', shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 } },
  segText: { fontSize: font.small, fontWeight: '700', color: colors.textMuted },
  segTextActive: { color: colors.primary },
  statRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  statIcon: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: spacing.md },
  statLabel: { flex: 1, fontSize: font.small, fontWeight: '700', color: colors.text },
  statReading: { flexDirection: 'row', alignItems: 'center', width: 96 },
  statVal: { fontSize: font.body, fontWeight: '800', color: colors.text, marginLeft: 2 },
  statNote: { fontSize: font.tiny, color: colors.textMuted, marginLeft: 4 },
  bars: { flexDirection: 'row', alignItems: 'flex-end' },
});
