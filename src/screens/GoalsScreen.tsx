import { router } from 'expo-router';
import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import BottomNav from '../components/common/BottomNav';
import GoalRow from '../components/goals/GoalRow';
import GoalsEmptyState from '../components/goals/GoalsEmptyState';
import GoalsPageHeader from '../components/goals/GoalsPageHeader';
import GoalsSummaryCard from '../components/goals/GoalsSummaryCard';
import { GOALS, TOTAL_SAVED } from '../data/goalsData';
import { colors, fonts, radius, spacing } from '../theme';

export default function GoalsScreen() {
  const hasGoals = GOALS.length > 0;

  const handleTabChange = (tab: string) => {
    if (tab === 'home') router.replace('/dashboard');
    else if (tab === 'transfers') router.push('/(transfer)/send-money');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <GoalsPageHeader />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {hasGoals ? (
          <>
            <GoalsSummaryCard
              totalSaved={TOTAL_SAVED}
              goalCount={GOALS.length}
              onAddGoal={() => router.push('/create-goal')}
            />

            <View style={styles.listHeader}>
              <Text style={styles.listTitle}>My Goals</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>

            {GOALS.map((g) => (
              <GoalRow key={g.id} goal={g} />
            ))}

            <TouchableOpacity
              style={styles.addGoalRow}
              activeOpacity={0.85}
              onPress={() => router.push('/create-goal')}
            >
              <View style={styles.addGoalIcon}>
                <Text style={styles.addGoalPlus}>+</Text>
              </View>
              <Text style={styles.addGoalText}>Add Another Goal</Text>
            </TouchableOpacity>
          </>
        ) : (
          <GoalsEmptyState onCreateGoal={() => router.push('/create-goal')} />
        )}
      </ScrollView>

      <BottomNav activeTab="goals" onChangeTab={handleTabChange} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingBottom: 32, paddingHorizontal: spacing.lg },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  listTitle: { fontSize: 16, color: colors.textDark, fontFamily: fonts.semiBold },
  seeAll: { fontSize: 13, color: colors.navActive, fontFamily: fonts.semiBold },
  addGoalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.xs,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  addGoalIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.navActive + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  addGoalPlus: { fontSize: 22, color: colors.navActive, fontFamily: fonts.semiBold, lineHeight: 24 },
  addGoalText: { flex: 1, fontSize: 14, color: colors.navActive, fontFamily: fonts.semiBold },
});
