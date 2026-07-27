import React from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { colors, fonts, radius, spacing } from "../../theme";

const DEFAULT_TRANSACTIONS = [
  {
    id: "1",
    title: "Netflix Subscription",
    subtitle: "Today, 8:45 AM",
    amount: "-$4,500.00",
  },
  {
    id: "2",
    title: "Netflix Subscription",
    subtitle: "Yesterday",
    amount: "-$4,500.00",
  },
  {
    id: "3",
    title: "Netflix Subscription",
    subtitle: "Subscription",
    amount: "-$4,500.00",
  },
];

function TransactionRow({ item }) {
  return (
    <View style={styles.row}>
      <View style={styles.iconBox} />
      <View style={styles.rowInfo}>
        <Text style={styles.rowTitle}>{item.title}</Text>
        <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
      </View>
      <Text style={styles.rowAmount}>{item.amount}</Text>
    </View>
  );
}

export default function RecentTransactions({
  transactions = DEFAULT_TRANSACTIONS,
  onSeeAll,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Recent Transactions</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.link}>See All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TransactionRow item={item} />}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          scrollEnabled={false}
        />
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
    color: colors.navActive,
    fontFamily: fonts.semiBold,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.sm,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    backgroundColor: colors.border,
  },
  rowInfo: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  rowTitle: {
    fontSize: 13,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
  },
  rowSubtitle: {
    fontSize: 11,
    color: colors.textGray,
    marginTop: 2,
    fontFamily: fonts.regular,
  },
  rowAmount: {
    fontSize: 13,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
  },
  separator: {
    height: 1,
    backgroundColor: colors.border,
  },
});
