/**
 * GoalsEmptyState
 * Shown when the user has no savings goals yet.
 * Displays an illustration, copy, and a "Create Goal" CTA.
 */
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../../theme';

type Props = { onCreateGoal: () => void };

export default function GoalsEmptyState({ onCreateGoal }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.illustration}>
        <Feather name="target" size={64} color={colors.navActive} />
        <View style={styles.badge}>
          <Feather name="plus" size={16} color={colors.white} />
        </View>
      </View>

      <Text style={styles.title}>No Savings Goals Yet</Text>
      <Text style={styles.subtitle}>
        Create your first goal and start building{'\n'}toward something meaningful.
      </Text>

      <TouchableOpacity style={styles.btn} activeOpacity={0.85} onPress={onCreateGoal}>
        <Feather name="plus" size={16} color={colors.white} />
        <Text style={styles.btnText}>Create Goal</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingTop: 60 },
  illustration: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.navActive + '12',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  badge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.navActive,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.bg,
  },
  title: {
    fontSize: 20,
    color: colors.textDark,
    fontFamily: fonts.bold,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textGray,
    fontFamily: fonts.regular,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: spacing.xl,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.navActive,
    borderRadius: radius.pill,
    paddingHorizontal: 32,
    paddingVertical: 14,
    gap: 8,
  },
  btnText: {
    fontSize: 15,
    color: colors.white,
    fontFamily: fonts.semiBold,
    marginLeft: 6,
  },
});
