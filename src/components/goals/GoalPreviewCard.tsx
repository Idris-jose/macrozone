/**
 * GoalPreviewCard
 * The compact gradient goal card + progress preview track shown
 * at the top of the Add Money screen.
 */
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../../theme';
import { formatMoney } from '../../data/goalsData';

type Props = {
  name: string;
  icon: string;
  color: string;
  saved: number;
  target: number;
  /** Optional: extra amount being added, to show a "new" preview fill */
  pendingAmount?: number;
};

export default function GoalPreviewCard({
  name,
  icon,
  color,
  saved,
  target,
  pendingAmount = 0,
}: Props) {
  const pct = Math.min(saved / target, 1);
  const newPct = Math.min((saved + pendingAmount) / target, 1);

  return (
    <>
      <LinearGradient
        colors={[color, color + 'BB']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.left}>
          <View style={styles.iconWrap}>
            <Feather name={icon as any} size={20} color={colors.white} />
          </View>
          <View>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.saved}>${formatMoney(saved)} saved</Text>
          </View>
        </View>
        <Text style={styles.pct}>{Math.round(pct * 100)}%</Text>
      </LinearGradient>

      {/* Progress preview track */}
      <View style={styles.trackWrap}>
        <View style={styles.track}>
          <View style={[styles.fillBase, { width: `${pct * 100}%` as any, backgroundColor: color }]} />
          {pendingAmount > 0 && (
            <View
              style={[
                styles.fillNew,
                {
                  left: `${pct * 100}%` as any,
                  width: `${(newPct - pct) * 100}%` as any,
                },
              ]}
            />
          )}
        </View>
        <View style={styles.labels}>
          <Text style={styles.labelText}>Remaining</Text>
          <Text style={styles.labelText}>${formatMoney(target - saved)}</Text>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  name: { fontSize: 14, color: colors.white, fontFamily: fonts.semiBold },
  saved: { fontSize: 12, color: 'rgba(255,255,255,0.8)', fontFamily: fonts.regular, marginTop: 2 },
  pct: { fontSize: 20, color: colors.white, fontFamily: fonts.bold },

  trackWrap: { marginBottom: spacing.md },
  track: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    overflow: 'hidden',
    position: 'relative',
  },
  fillBase: { position: 'absolute', left: 0, top: 0, height: '100%', borderRadius: radius.pill },
  fillNew: {
    position: 'absolute',
    top: 0,
    height: '100%',
    backgroundColor: colors.green,
    borderRadius: radius.pill,
    opacity: 0.6,
  },
  labels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  labelText: { fontSize: 11, color: colors.textGray, fontFamily: fonts.regular },
});
