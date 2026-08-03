import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors, fonts, radius, spacing } from '../theme';

// ─── Data (would normally come from a store/API) ───────────────────────────────
const GOALS_MAP: Record<
  string,
  {
    id: string;
    name: string;
    saved: number;
    target: number;
    daysLeft: number;
    deadline: string;
    color: string;
    icon: string;
    activity: { label: string; amount: number; date: string }[];
  }
> = {
  '1': {
    id: '1',
    name: 'MacBook Pro',
    saved: 850,
    target: 1250,
    daysLeft: 12,
    deadline: 'December 23, 2026',
    color: '#3A5CFF',
    icon: 'monitor',
    activity: [
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 30' },
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 23' },
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 16' },
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 9' },
      { label: 'Automatic Deposit', amount: 50, date: 'Jul 2' },
    ],
  },
  '2': {
    id: '2',
    name: 'iPhone 16 Pro',
    saved: 340,
    target: 1000,
    daysLeft: 32,
    deadline: 'September 4, 2026',
    color: '#8B5CF6',
    icon: 'smartphone',
    activity: [
      { label: 'Manual Deposit', amount: 100, date: 'Jul 28' },
      { label: 'Automatic Deposit', amount: 40, date: 'Jul 21' },
    ],
  },
  '3': {
    id: '3',
    name: 'Emergency Fund',
    saved: 1200,
    target: 5000,
    daysLeft: 90,
    deadline: 'November 1, 2026',
    color: '#1FC98C',
    icon: 'shield',
    activity: [
      { label: 'Automatic Deposit', amount: 200, date: 'Jul 30' },
      { label: 'Automatic Deposit', amount: 200, date: 'Jul 23' },
      { label: 'Bonus Deposit', amount: 400, date: 'Jul 15' },
    ],
  },
  '4': {
    id: '4',
    name: 'Vacation – Bali',
    saved: 600,
    target: 2000,
    daysLeft: 60,
    deadline: 'October 3, 2026',
    color: '#F59E0B',
    icon: 'sun',
    activity: [
      { label: 'Manual Deposit', amount: 200, date: 'Jul 25' },
      { label: 'Automatic Deposit', amount: 100, date: 'Jul 18' },
      { label: 'Automatic Deposit', amount: 100, date: 'Jul 11' },
    ],
  },
};

// ─── Circular progress ────────────────────────────────────────────────────────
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
        {/* Track */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={colors.border}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Fill */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      {/* Center label */}
      <View style={StyleSheet.absoluteFill as any}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={[styles.pctLabel, { color }]}>{Math.round(pct * 100)}%</Text>
          <Text style={styles.pctSub}>Saved</Text>
        </View>
      </View>
    </View>
  );
}

// ─── Activity row ─────────────────────────────────────────────────────────────
function ActivityRow({
  item,
}: {
  item: { label: string; amount: number; date: string };
}) {
  return (
    <View style={styles.activityRow}>
      <View style={styles.activityIconWrap}>
        <Feather name="arrow-down-left" size={14} color={colors.green} />
      </View>
      <View style={styles.activityInfo}>
        <Text style={styles.activityLabel}>{item.label}</Text>
        <Text style={styles.activityDate}>{item.date}</Text>
      </View>
      <Text style={styles.activityAmount}>+${item.amount.toFixed(2)}</Text>
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function GoalDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const goal = GOALS_MAP[id ?? '1'];

  if (!goal) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: colors.textGray, fontFamily: fonts.regular }}>
            Goal not found.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const pct = Math.min(goal.saved / goal.target, 1);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          activeOpacity={0.7}
        >
          <Feather name="arrow-left" size={20} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Goal Details</Text>
        <TouchableOpacity style={styles.bellBtn} activeOpacity={0.7}>
          <Feather name="bell" size={20} color={colors.textDark} />
          <View style={styles.bellDot} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
  

        {/* ── Progress section ── */}
        <View style={styles.card}>
          <View style={styles.progressRow}>
            <CircularProgress pct={pct} color={goal.color} />

            <View style={styles.progressStats}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Goal Name</Text>
                <Text style={styles.statValue}>{goal.name}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Goal Amount</Text>
                <Text style={styles.statValue}>
                  ${goal.target.toLocaleString()}
                </Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Deadline</Text>
                <Text style={styles.statValue}>{goal.deadline}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Saved</Text>
                <Text style={[styles.statValue, { color: colors.green }]}>
                  ${goal.saved.toLocaleString()}
                </Text>
              </View>
            </View>
          </View>

          {/* Linear track */}
          <View style={styles.linearTrack}>
            <View
              style={[
                styles.linearFill,
                {
                  width: `${pct * 100}%` as any,
                  backgroundColor: goal.color,
                },
              ]}
            />
          </View>
          <View style={styles.linearLabels}>
            <Text style={styles.linearLabel}>$0</Text>
            <Text style={styles.linearLabel}>
              ${goal.target.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* ── Savings Activity ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Savings Activity</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          {goal.activity.map((item, i) => (
            <React.Fragment key={i}>
              <ActivityRow item={item} />
              {i < goal.activity.length - 1 && (
                <View style={styles.activityDivider} />
              )}
            </React.Fragment>
          ))}
        </View>

        {/* ── Action buttons ── */}
        <TouchableOpacity
          style={styles.primaryBtn}
          activeOpacity={0.85}
          onPress={() =>
            router.push({ pathname: '/add-money', params: { id: goal.id } })
          }
        >
          <Feather name="plus-circle" size={18} color={colors.white} />
          <Text style={styles.primaryBtnText}>Add Money</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.8}>
          <Feather name="edit-2" size={16} color={colors.navActive} />
          <Text style={styles.outlineBtnText}>Edit Goal</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: 40 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
  },
  bellBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF4D4D',
  },

  // Hero
  heroCard: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  heroIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  heroName: {
    fontSize: 22,
    color: colors.white,
    fontFamily: fonts.bold,
    marginBottom: 4,
  },
  heroDeadline: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    fontFamily: fonts.medium,
  },

  // Card container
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

  // Progress
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  pctLabel: { fontSize: 22, fontFamily: fonts.bold },
  pctSub: {
    fontSize: 11,
    color: colors.textGray,
    fontFamily: fonts.regular,
    marginTop: 2,
  },

  progressStats: { flex: 1 },
  statItem: { paddingVertical: 6 },
  statLabel: {
    fontSize: 11,
    color: colors.textGray,
    fontFamily: fonts.regular,
  },
  statValue: {
    fontSize: 13,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
    marginTop: 2,
  },
  statDivider: {
    height: 1,
    backgroundColor: colors.border,
  },

  linearTrack: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    overflow: 'hidden',
    marginTop: spacing.md,
  },
  linearFill: { height: '100%', borderRadius: radius.pill },
  linearLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  linearLabel: {
    fontSize: 11,
    color: colors.textGray,
    fontFamily: fonts.regular,
  },

  // Section header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 15,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
  },
  seeAll: {
    fontSize: 13,
    color: colors.navActive,
    fontFamily: fonts.semiBold,
  },

  // Activity
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  activityIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.greenLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  activityInfo: { flex: 1 },
  activityLabel: {
    fontSize: 13,
    color: colors.textDark,
    fontFamily: fonts.medium,
  },
  activityDate: {
    fontSize: 11,
    color: colors.textGray,
    fontFamily: fonts.regular,
    marginTop: 2,
  },
  activityAmount: {
    fontSize: 13,
    color: colors.green,
    fontFamily: fonts.semiBold,
  },
  activityDivider: { height: 1, backgroundColor: colors.border },

  // Buttons
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.navActive,
    borderRadius: radius.pill,
    paddingVertical: 15,
    gap: 8,
    marginBottom: spacing.sm,
  },
  primaryBtnText: {
    fontSize: 15,
    color: colors.white,
    fontFamily: fonts.semiBold,
    marginLeft: 4,
  },
  outlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.navActive,
    borderRadius: radius.pill,
    paddingVertical: 14,
    gap: 8,
    marginBottom: spacing.md,
  },
  outlineBtnText: {
    fontSize: 15,
    color: colors.navActive,
    fontFamily: fonts.semiBold,
    marginLeft: 4,
  },
});
