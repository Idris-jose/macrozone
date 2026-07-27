import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { colors, fonts, radius, spacing } from "../../theme";

function ProgressRing({ size = 56, strokeWidth = 5, progress = 0.84 }) {
  const radiusPx = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radiusPx;
  const dashOffset = circumference * (1 - progress);

  return (
    <Svg width={size} height={size}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radiusPx}
        stroke={colors.border}
        strokeWidth={strokeWidth}
        fill="none"
      />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={radiusPx}
        stroke={colors.green}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        rotation="-90"
        origin={`${size / 2}, ${size / 2}`}
      />
    </Svg>
  );
}

export default function SavingsGoal({
  goalName = "MacBook Pro",
  saved = 800,
  target = 1200,
  progress = 0.84,
  daysLeft = 12,
  onViewGoals,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Savings Goal</Text>
        <TouchableOpacity onPress={onViewGoals}>
          <Text style={styles.link}>View Goals</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View style={styles.ringWrap}>
          <ProgressRing progress={progress} />
          <View style={styles.ringCenter}>
            <Text style={styles.ringPercent}>
              {Math.round(progress * 100)}%
            </Text>
          </View>
        </View>

        <View style={styles.info}>
          <Text style={styles.goalName}>{goalName}</Text>
          <Text style={styles.goalAmount}>
            ${saved}/${target}
          </Text>
        </View>

        <Text style={styles.daysLeft}>{daysLeft} days left</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 15,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
  },
  link: {
    fontSize: 12,
    color: colors.green,
    fontFamily: fonts.semiBold,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  ringWrap: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  ringCenter: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  ringPercent: {
    fontSize: 11,
    color: colors.textDark,
    fontFamily: fonts.bold,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  goalName: {
    fontSize: 14,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
  },
  goalAmount: {
    fontSize: 12,
    color: colors.textGray,
    marginTop: 2,
    fontFamily: fonts.regular,
  },
  daysLeft: {
    fontSize: 11,
    color: colors.textGray,
    fontFamily: fonts.regular,
  },
});
