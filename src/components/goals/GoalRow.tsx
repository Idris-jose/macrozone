/**
 * GoalRow
 * A single tappable row in the Goals list. Shows icon, name, progress bar,
 * saved/target amounts, percentage, and days remaining.
 */
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../../theme';
import { Goal, formatAmount } from '../../data/goalsData';

type Props = { goal: Goal };

export default function GoalRow({ goal }: Props) {
  const pct = Math.min(goal.saved / goal.target, 1);

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={() => router.push({ pathname: '/goal-detail', params: { id: goal.id } })}
    >
      {/* Icon bubble */}
      <View style={[styles.iconBubble, { backgroundColor: goal.color + '20' }]}>
        <Feather name={goal.icon as any} size={20} color={goal.color} />
      </View>

      {/* Info */}
      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.name}>{goal.name}</Text>
          <Text style={[styles.pct, { color: goal.color }]}>
            {Math.round(pct * 100)}%
          </Text>
        </View>

        <Text style={styles.amounts}>
          ${formatAmount(goal.saved)}{' '}
          <Text style={styles.of}>of ${formatAmount(goal.target)}</Text>
        </Text>

        <View style={styles.track}>
          <View
            style={[
              styles.fill,
              { width: `${pct * 100}%` as any, backgroundColor: goal.color },
            ]}
          />
        </View>

        <Text style={styles.daysLeft}>
          <Feather name="clock" size={10} color={colors.textGray} />{' '}
          {goal.daysLeft} days left
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconBubble: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  info: { flex: 1 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { fontSize: 14, color: colors.textDark, fontFamily: fonts.semiBold },
  pct: { fontSize: 13, fontFamily: fonts.bold },
  amounts: {
    fontSize: 12,
    color: colors.textDark,
    fontFamily: fonts.medium,
    marginTop: 2,
    marginBottom: 6,
  },
  of: { color: colors.textGray, fontFamily: fonts.regular },
  track: {
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: radius.pill },
  daysLeft: {
    fontSize: 11,
    color: colors.textGray,
    fontFamily: fonts.regular,
    marginTop: 5,
  },
});
