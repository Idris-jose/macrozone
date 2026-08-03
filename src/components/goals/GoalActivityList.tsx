/**
 * GoalActivityList
 * The "Savings Activity" white card on the Goal Detail screen.
 * Renders a list of deposit entries separated by dividers.
 */
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../../theme';
import { GoalActivity } from '../../data/goalsData';

type Props = {
  activity: GoalActivity[];
  onSeeAll?: () => void;
};

function ActivityRow({ item }: { item: GoalActivity }) {
  return (
    <View style={styles.row}>
      <View style={styles.iconWrap}>
        <Feather name="arrow-down-left" size={14} color={colors.green} />
      </View>
      <View style={styles.info}>
        <Text style={styles.label}>{item.label}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <Text style={styles.amount}>+${item.amount.toFixed(2)}</Text>
    </View>
  );
}

export default function GoalActivityList({ activity, onSeeAll }: Props) {
  return (
    <>
      {/* Section header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Savings Activity</Text>
        <TouchableOpacity activeOpacity={0.7} onPress={onSeeAll}>
          <Text style={styles.seeAll}>See All</Text>
        </TouchableOpacity>
      </View>

      {/* Activity card */}
      <View style={styles.card}>
        {activity.map((item, i) => (
          <React.Fragment key={i}>
            <ActivityRow item={item} />
            {i < activity.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: { fontSize: 15, color: colors.textDark, fontFamily: fonts.semiBold },
  seeAll: { fontSize: 13, color: colors.navActive, fontFamily: fonts.semiBold },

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
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.greenLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  info: { flex: 1 },
  label: { fontSize: 13, color: colors.textDark, fontFamily: fonts.medium },
  date: { fontSize: 11, color: colors.textGray, fontFamily: fonts.regular, marginTop: 2 },
  amount: { fontSize: 13, color: colors.green, fontFamily: fonts.semiBold },
  divider: { height: 1, backgroundColor: colors.border },
});
