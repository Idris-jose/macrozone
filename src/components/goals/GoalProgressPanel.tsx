/**
 * GoalProgressPanel
 * The white card on Goal Detail that shows a circular SVG progress ring
 * alongside a 4-stat grid (name, amount, deadline, saved) and a linear track.
 */
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, fonts, radius, spacing } from '../../theme';

// ─── Circular progress ring ───────────────────────────────────────────────────
function CircularProgress({
  pct,
  color,
  size = 130,
  strokeWidth = 10,
}: {
  pct: number;
  color: string;
  size?: number;
  strokeWidth?: number;
}) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ * pct;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2} cy={size / 2} r={r}
          stroke={colors.border} strokeWidth={strokeWidth} fill="none"
        />
        <Circle
          cx={size / 2} cy={size / 2} r={r}
          stroke={color} strokeWidth={strokeWidth} fill="none"
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={StyleSheet.absoluteFill as any}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={[styles.pctLabel, { color }]}>{Math.round(pct * 100)}%</Text>
          <Text style={styles.pctSub}>Saved</Text>
        </View>
      </View>
    </View>
  );
}

// ─── Stat row ─────────────────────────────────────────────────────────────────
function StatItem({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, valueColor ? { color: valueColor } : undefined]}>
        {value}
      </Text>
    </View>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
type Props = {
  name: string;
  saved: number;
  target: number;
  deadline: string;
  color: string;
};

export default function GoalProgressPanel({ name, saved, target, deadline, color }: Props) {
  const pct = Math.min(saved / target, 1);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <CircularProgress pct={pct} color={color} />

        <View style={styles.stats}>
          <StatItem label="Goal Name" value={name} />
          <View style={styles.divider} />
          <StatItem label="Goal Amount" value={`$${target.toLocaleString()}`} />
          <View style={styles.divider} />
          <StatItem label="Deadline" value={deadline} />
          <View style={styles.divider} />
          <StatItem label="Saved" value={`$${saved.toLocaleString()}`} valueColor={colors.green} />
        </View>
      </View>

      {/* Linear track */}
      <View style={styles.linearTrack}>
        <View
          style={[
            styles.linearFill,
            { width: `${pct * 100}%` as any, backgroundColor: color },
          ]}
        />
      </View>
      <View style={styles.linearLabels}>
        <Text style={styles.linearLabel}>$0</Text>
        <Text style={styles.linearLabel}>${target.toLocaleString()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  pctLabel: { fontSize: 22, fontFamily: fonts.bold },
  pctSub: { fontSize: 11, color: colors.textGray, fontFamily: fonts.regular, marginTop: 2 },
  stats: { flex: 1 },
  statItem: { paddingVertical: 6 },
  statLabel: { fontSize: 11, color: colors.textGray, fontFamily: fonts.regular },
  statValue: { fontSize: 13, color: colors.textDark, fontFamily: fonts.semiBold, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.border },
  linearTrack: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    overflow: 'hidden',
    marginTop: spacing.md,
  },
  linearFill: { height: '100%', borderRadius: radius.pill },
  linearLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  linearLabel: { fontSize: 11, color: colors.textGray, fontFamily: fonts.regular },
});
