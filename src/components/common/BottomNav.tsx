import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, fonts } from '../../theme';

const TABS = [
  { key: 'analytics', label: 'Analytics', icon: 'bar-chart-2' },
  { key: 'transfers', label: 'Transfers', icon: 'send' },
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'goals', label: 'Goals', icon: 'target' },
  { key: 'profile', label: 'Profile', icon: 'user' },
];

export default function BottomNav({ activeTab = 'home', onChangeTab }) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <TouchableOpacity
            key={tab.key}
            style={styles.tab}
            activeOpacity={0.7}
            onPress={() => onChangeTab && onChangeTab(tab.key)}
          >
            {tab.key === 'home' && isActive ? (
              <View style={styles.homeBubble}>
                <Feather name={tab.icon} size={18} color={colors.white} />
              </View>
            ) : (
              <Feather
                name={tab.icon}
                size={18}
                color={isActive ? colors.navActive : colors.navInactive}
              />
            )}
            <Text style={[styles.label, isActive && styles.labelActive]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 56,
  },
  homeBubble: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.navActive,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  label: {
    fontSize: 10,
    color: colors.navInactive,
    marginTop: 3,
    fontFamily: fonts.medium,
  },
  labelActive: {
    fontSize: 10,
    color: colors.navActive,
    marginTop: 3,
    fontFamily: fonts.semiBold,
  },
});