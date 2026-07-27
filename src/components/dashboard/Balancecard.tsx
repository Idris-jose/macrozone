import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, fonts, radius, spacing } from "../../theme";

const ACTIONS = [
  { key: "add", label: "Add Money", icon: "plus" },
  { key: "withdraw", label: "send money", icon: "arrow-up-right" },
  { key: "transactions", label: "Transactions", icon: "list" },
];

export default function BalanceCard({
  balance = "1,250,00.00",
  changepercent = 10,
  changeLabel = "from last month",
  onAction,
}) {
  return (
    <LinearGradient
      colors={[colors.cardBlueStart, colors.cardBlueEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      {/* Balance info section — has card padding */}
      <View style={styles.contentWrapper}>
        <Text style={styles.label}>Available Balance</Text>
        <Text style={styles.amount}>${balance}</Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={styles.changepercent}>{changepercent.toFixed(2)}%</Text>
          <Text style={styles.change}>{changeLabel}</Text>
        </View>
      </View>

      {/* Divider line between content and actions */}
      <View style={styles.divider} />

      {/* Actions section — flush to card edges, no outer padding */}
      <View style={styles.actionsRow}>
        {ACTIONS.map((action, index) => (
          <React.Fragment key={action.key}>
            <TouchableOpacity
              style={styles.actionButton}
              activeOpacity={0.7}
              onPress={() => onAction && onAction(action.key)}
            >
              <View style={styles.actionIconWrap}>
                <Feather
                  name={action.icon}
                  size={14}
                  color={colors.cardBlueEnd}
                />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>

            {/* Vertical separator between actions */}
            {index !== ACTIONS.length - 1 && (
              <View style={styles.actionSeparator} />
            )}
          </React.Fragment>
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    borderRadius: radius.lg,
    overflow: "hidden",
  },
  contentWrapper: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  label: {
    color: colors.textLight,
    fontSize: 13,
    fontFamily: fonts.medium,
  },
  amount: {
    color: colors.white,
    fontSize: 30,
    marginTop: spacing.xs,
    fontFamily: fonts.medium,
  },
  change: {
    color: colors.textLight,
    fontSize: 12,
    marginTop: 4,
    fontFamily: fonts.regular,
  },
  changepercent: {
    color: "#35F1D1",
    fontSize: 12,
    marginTop: 4,
    marginRight: 3,
    fontFamily: fonts.regular,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    paddingVertical: 14,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingVertical: 4,
  },
  actionSeparator: {
    width: 1,
    height: 20,
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  actionIconWrap: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 6,
  },
  actionLabel: {
    color: colors.white,
    fontSize: 11,
    fontFamily: fonts.semiBold,
  },
});
