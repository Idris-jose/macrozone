/**
 * GoalHeroCard
 * The coloured gradient card at the top of the Goal Detail screen
 * showing the goal's icon, name, and deadline.
 */
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../../theme';

type Props = {
  name: string;
  icon: string;
  deadline: string;
  color: string;
};

export default function GoalHeroCard({ name, icon, deadline, color }: Props) {
  return (
    <LinearGradient
      colors={[color, color + 'CC']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.iconWrap}>
        <Feather name={icon as any} size={36} color={colors.white} />
      </View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.deadline}>
        <Feather name="calendar" size={11} color="rgba(255,255,255,0.8)" />{' '}
        {deadline}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconWrap: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  name: {
    fontSize: 22,
    color: colors.white,
    fontFamily: fonts.bold,
    marginBottom: 4,
  },
  deadline: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    fontFamily: fonts.medium,
  },
});
