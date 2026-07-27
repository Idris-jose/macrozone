import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { colors, fonts, radius, spacing } from "../../theme";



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
         <View style={styles.back} />
       </View>

        <View style={styles.info}>
          <Text style={styles.goalName}>{goalName}</Text>
          <Text style={styles.goalAmount}>
            ${saved}/${target}
          </Text>
          <View style={styles.track}>
                  <View
                    style={[styles.fill, { width: `${Math.min(progress, 1) * 100}%` }]}
                  />
           </View>
           <Text style={styles.daysLeft}>{daysLeft} days left</Text>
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
  back: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.border,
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
     marginBottom: 4,
    color: colors.textGray,
    marginTop: 2,
    fontFamily: fonts.regular,
  },
  daysLeft: {
    fontSize: 11,
     marginTop: 10,
    color: colors.textGray,
    fontFamily: fonts.regular,
  },
});
