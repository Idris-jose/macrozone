/**
 * GoalsPageHeader
 * The top bar shown on the Goals list screen — title + notification bell.
 */
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, spacing } from '../../theme';

export default function GoalsPageHeader() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Savings Goals</Text>
      <TouchableOpacity style={styles.bellBtn} activeOpacity={0.7}>
        <Feather name="bell" size={20} color={colors.textDark} />
        <View style={styles.dot} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: 22,
    color: colors.textDark,
    fontFamily: fonts.bold,
  },
  bellBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF4D4D',
  },
});
