import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, fonts, radius, spacing } from "../../theme";

export default function SpendingOverview({
  period = "Monthly",
  budgetLabel = "Budget: $350,000",
  progress = 0.55,
  onViewAnalytics,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Spending Overview</Text>
        <Text style={styles.period}>{period}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.track}>
          <View
            style={[styles.fill, { width: `${Math.min(progress, 1) * 100}%` }]}
          />
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.budget}>{budgetLabel}</Text>
          <TouchableOpacity onPress={onViewAnalytics}>
            <Text style={styles.link}>View Analytics →</Text>
          </TouchableOpacity>
        </View>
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
  period: {
    fontSize: 12,
    color: colors.textGray,
    fontFamily: fonts.regular,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  track: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: radius.pill,
    backgroundColor: colors.navActive,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: spacing.sm,
  },
  budget: {
    fontSize: 12,
    color: colors.textGray,
    fontFamily: fonts.regular,
  },
  link: {
    fontSize: 12,
    color: colors.navActive,
    fontFamily: fonts.semiBold,
  },
});
