/**
 * GoalsSummaryCard
 * The blue gradient card at the top of the Goals list that shows total saved
 * across all goals and an "Add New Goal" action pill.
 */
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../../theme';
import { formatAmount } from '../../data/goalsData';

type Props = {
  totalSaved: number;
  goalCount: number;
  onAddGoal: () => void;
};

export default function GoalsSummaryCard({ totalSaved, goalCount, onAddGoal }: Props) {
  return (
    <LinearGradient
      colors={[colors.cardBlueStart, colors.cardBlueEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Text style={styles.label}>Total Saved</Text>
      <Text style={styles.amount}>${formatAmount(totalSaved)}</Text>

      <View style={styles.meta}>
        <View style={styles.pill}>
          <Feather name="target" size={12} color={colors.white} />
          <Text style={styles.pillText}>Across {goalCount} Goals</Text>
        </View>
      </View>

    
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    fontFamily: fonts.medium,
  },
  amount: {
    fontSize: 34,
    color: colors.white,
    fontFamily: fonts.bold,
    marginTop: 4,
  },
  meta: { flexDirection: 'row', marginTop: spacing.sm },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pillText: {
    fontSize: 15,
    color: colors.white,
    fontFamily: fonts.regular,
    marginLeft: 2,
  },
  addPill: {
    alignSelf: 'flex-start',
    marginTop: spacing.md,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  addPillText: {
    fontSize: 12,
    color: colors.white,
    fontFamily: fonts.semiBold,
  },
});
