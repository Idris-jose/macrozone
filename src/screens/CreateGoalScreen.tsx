import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, fonts, radius, spacing } from '../theme';

const CATEGORIES = ['Tech', 'Travel', 'Health', 'Education', 'Home', 'Other'];

const ICON_OPTIONS = [
  { name: 'monitor', color: '#3A5CFF' },
  { name: 'smartphone', color: '#8B5CF6' },
  { name: 'shield', color: '#1FC98C' },
  { name: 'sun', color: '#F59E0B' },
  { name: 'home', color: '#EF4444' },
  { name: 'book', color: '#EC4899' },
  { name: 'heart', color: '#F97316' },
  { name: 'star', color: '#14B8A6' },
];

const FREQUENCIES = ['Daily', 'Weekly', 'Monthly'] as const;

export default function CreateGoalScreen() {
  const [goalName, setGoalName] = useState('');
  const [goalAmount, setGoalAmount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [category, setCategory] = useState('Tech');
  const [selectedIcon, setSelectedIcon] = useState(0);
  const [autoSave, setAutoSave] = useState(false);
  const [frequency, setFrequency] = useState<(typeof FREQUENCIES)[number]>('Monthly');

  const isValid = goalName.trim().length > 0 && goalAmount.trim().length > 0;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* ── Header ── */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <Feather name="arrow-left" size={20} color={colors.textDark} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Goal</Text>
          <TouchableOpacity style={styles.bellBtn} activeOpacity={0.7}>
            <Feather name="bell" size={20} color={colors.textDark} />
            <View style={styles.bellDot} />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          {/* ── Goal Name ── */}
          <Text style={styles.label}>Goal Name</Text>
          <View style={styles.inputWrap}>
            <Feather
              name="flag"
              size={16}
              color={colors.textGray}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="New iPhone 16 Pro"
              placeholderTextColor={colors.textGray}
              value={goalName}
              onChangeText={setGoalName}
            />
          </View>

          {/* ── Goal Amount ── */}
          <Text style={styles.label}>Goal Amount</Text>
          <View style={styles.inputWrap}>
            <Text style={styles.currencySymbol}>$</Text>
            <TextInput
              style={styles.input}
              placeholder="1,000.00"
              placeholderTextColor={colors.textGray}
              value={goalAmount}
              onChangeText={setGoalAmount}
              keyboardType="decimal-pad"
            />
          </View>

          {/* ── Deadline ── */}
          <Text style={styles.label}>Deadline</Text>
          <View style={styles.inputWrap}>
            <Feather
              name="calendar"
              size={16}
              color={colors.textGray}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="30 Nov 2026"
              placeholderTextColor={colors.textGray}
              value={deadline}
              onChangeText={setDeadline}
            />
          </View>

          {/* ── Category ── */}
          <Text style={styles.label}>Category</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
            contentContainerStyle={{ gap: spacing.sm }}
          >
            {CATEGORIES.map((c) => (
              <TouchableOpacity
                key={c}
                style={[
                  styles.categoryChip,
                  category === c && styles.categoryChipActive,
                ]}
                onPress={() => setCategory(c)}
                activeOpacity={0.75}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    category === c && styles.categoryChipTextActive,
                  ]}
                >
                  {c}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* ── Icon picker ── */}
          <Text style={styles.label}>Choose an Icon</Text>
          <View style={styles.iconGrid}>
            {ICON_OPTIONS.map((opt, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.iconOption,
                  { backgroundColor: opt.color + '20' },
                  selectedIcon === i && {
                    borderWidth: 2,
                    borderColor: opt.color,
                  },
                ]}
                onPress={() => setSelectedIcon(i)}
                activeOpacity={0.75}
              >
                <Feather name={opt.name as any} size={20} color={opt.color} />
              </TouchableOpacity>
            ))}
          </View>

          {/* ── Auto-save toggle ── */}
          <View style={styles.card}>
            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.toggleTitle}>Enable automatic savings</Text>
                <Text style={styles.toggleSub}>
                  Set up recurring transfers on a schedule.
                </Text>
              </View>
              <Switch
                value={autoSave}
                onValueChange={setAutoSave}
                trackColor={{ false: colors.border, true: colors.navActive }}
                thumbColor={colors.white}
              />
            </View>

            {/* ── Frequency ── (only shown when auto-save on) */}
            {autoSave && (
              <>
                <View style={styles.divider} />
                <Text style={styles.frequencyLabel}>Frequency</Text>
                <View style={styles.frequencyRow}>
                  {FREQUENCIES.map((f) => (
                    <TouchableOpacity
                      key={f}
                      style={[
                        styles.freqBtn,
                        frequency === f && styles.freqBtnActive,
                      ]}
                      onPress={() => setFrequency(f)}
                      activeOpacity={0.8}
                    >
                      <Text
                        style={[
                          styles.freqBtnText,
                          frequency === f && styles.freqBtnTextActive,
                        ]}
                      >
                        {f}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}
          </View>

          {/* ── Create button ── */}
          <TouchableOpacity
            style={[styles.createBtn, !isValid && styles.createBtnDisabled]}
            activeOpacity={isValid ? 0.85 : 1}
            onPress={() => {
              if (isValid) router.back();
            }}
          >
            <Feather name="check-circle" size={18} color={colors.white} />
            <Text style={styles.createBtnText}>Create Goal</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: 48 },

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

  // Form
  label: {
    fontSize: 13,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
    marginBottom: spacing.xs,
    marginTop: spacing.md,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    height: 50,
  },
  inputIcon: { marginRight: spacing.sm },
  currencySymbol: {
    fontSize: 16,
    color: colors.textGray,
    fontFamily: fonts.medium,
    marginRight: 4,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.textDark,
    fontFamily: fonts.regular,
    height: '100%',
  },

  // Category
  categoryScroll: { marginBottom: 4 },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipActive: {
    backgroundColor: colors.navActive,
    borderColor: colors.navActive,
  },
  categoryChipText: {
    fontSize: 13,
    color: colors.textGray,
    fontFamily: fonts.medium,
  },
  categoryChipTextActive: { color: colors.white, fontFamily: fonts.semiBold },

  // Icon grid
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: 4,
  },
  iconOption: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Card (toggle + frequency)
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleTitle: {
    fontSize: 14,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
    maxWidth: '75%',
  },
  toggleSub: {
    fontSize: 12,
    color: colors.textGray,
    fontFamily: fonts.regular,
    marginTop: 3,
    maxWidth: '80%',
  },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  frequencyLabel: {
    fontSize: 13,
    color: colors.textGray,
    fontFamily: fonts.medium,
    marginBottom: spacing.sm,
  },
  frequencyRow: { flexDirection: 'row', gap: spacing.sm },
  freqBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  freqBtnActive: {
    backgroundColor: colors.navActive,
    borderColor: colors.navActive,
  },
  freqBtnText: { fontSize: 13, color: colors.textGray, fontFamily: fonts.medium },
  freqBtnTextActive: { color: colors.white, fontFamily: fonts.semiBold },

  // Create button
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.navActive,
    borderRadius: radius.pill,
    paddingVertical: 16,
    gap: 8,
    marginTop: spacing.xl,
  },
  createBtnDisabled: { opacity: 0.5 },
  createBtnText: {
    fontSize: 16,
    color: colors.white,
    fontFamily: fonts.semiBold,
    marginLeft: 4,
  },
});
