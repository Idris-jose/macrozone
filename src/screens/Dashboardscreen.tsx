import { router } from "expo-router";
import React from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet } from "react-native";

import BottomNav from "../components/common/BottomNav";
import BalanceCard from "../components/dashboard/Balancecard";
import QuickActions from "../components/dashboard/Quickactions";
import RecentTransactions from "../components/dashboard/Recenttransactions";
import SavingsGoal from "../components/dashboard/Savingsgoal";
import SpendingOverview from "../components/dashboard/Spendingoverview";
import Header from "../components/common/Header";
import { colors } from "../theme";

export default function DashboardScreen({ userName = "Jose" }) {
  const handleBalanceCardAction = (actionKey: string) => {
    if (actionKey === "withdraw" || actionKey === "send") {
      router.push("/(transfer)/send-money");
    }
  };

  const handleTabChange = (tabKey: string) => {
    if (tabKey === "transfers") {
      router.push("/(transfer)/send-money");
    } else if (tabKey === "goals") {
      router.push("/goals");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header name={userName} avatarUri="" />
        <BalanceCard onAction={handleBalanceCardAction} />
        <QuickActions onEdit={() => {}} onPressItem={() => {}} />
        <SpendingOverview onViewAnalytics={() => {}} />
        <SavingsGoal onViewGoals={() => {}} />
        <RecentTransactions onSeeAll={() => {}} />
      </ScrollView>

      <BottomNav activeTab="home" onChangeTab={handleTabChange} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    paddingBottom: 24,
  },
});
