/**
 * CreateGoalForm
 * All form fields for the Create Goal screen:
 * name, amount, deadline, category chips, icon picker, and auto-save toggle.
 */
import { Feather } from '@expo/vector-icons';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, fonts, radius, spacing } from '../../theme';

const CATEGORIES = ['Tech', 'Travel', 'Health', 'Education', 'Home', 'Other'];

export const ICON_OPTIONS = [
  { name: 'monitor',    color: '#3A5CFF' },
  { name: 'smartphone', color: '#8B5CF6' },
  { name: 'shield',     color: '#1FC98C' },
  { name: 'sun',        color: '#F59E0B' },
  { name: 'home',       color: '#EF4444' },
  { name: 'book',       color: '#EC4899' },
  { name: 'heart',      color: '#F97316' },
  { name: 'star',       color: '#14B8A6' },
];

export const FREQUENCIES = ['Daily', 'Weekly', 'Monthly'] as const;
export type Frequency = (typeof FREQUENCIES)[number];

type Props = {
  goalName: string;
  goalAmount: string;
  deadline: string;
  category: string;
  selectedIcon: number;
  autoSave: boolean;
  frequency: Frequency;
  onChangeGoalName: (v: string) => void;
  onChangeGoalAmount: (v: string) => void;
  onChangeDeadline: (v: string) => void;
  onChangeCategory: (v: string) => void;
  onChangeIcon: (i: number) => void;
  onChangeAutoSave: (v: boolean) => void;
  onChangeFrequency: (v: Frequency) => void;
};

// ─── Reusable field input ─────────────────────────────────────────────────────
function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      {children}
    </>
  );
}

export default function CreateGoalForm({
  goalName, goalAmount, deadline, category,
  selectedIcon, autoSave, frequency,
  onChangeGoalName, onChangeGoalAmount, onChangeDeadline,
  onChangeCategory, onChangeIcon, onChangeAutoSave, onChangeFrequency,
}: Props) {
  return (
    <>
      {/* Goal Name */}
      <FormField label="Goal Name">
        <View style={styles.inputWrap}>
          <Feather name="flag" size={16} color={colors.textGray} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="New iPhone 16 Pro"
            placeholderTextColor={colors.textGray}
            value={goalName}
            onChangeText={onChangeGoalName}
          />
        </View>
      </FormField>

      {/* Goal Amount */}
      <FormField label="Goal Amount">
        <View style={styles.inputWrap}>
          <Text style={styles.currency}>$</Text>
          <TextInput
            style={styles.input}
            placeholder="1,000.00"
            placeholderTextColor={colors.textGray}
            value={goalAmount}
            onChangeText={onChangeGoalAmount}
            keyboardType="decimal-pad"
          />
        </View>
      </FormField>

      {/* Deadline */}
      <FormField label="Deadline">
        <View style={styles.inputWrap}>
          <Feather name="calendar" size={16} color={colors.textGray} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="30 Nov 2026"
            placeholderTextColor={colors.textGray}
            value={deadline}
            onChangeText={onChangeDeadline}
          />
        </View>
      </FormField>

      {/* Category */}
      <FormField label="Category">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={{ gap: spacing.sm }}
        >
          {CATEGORIES.map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.chip, category === c && styles.chipActive]}
              onPress={() => onChangeCategory(c)}
              activeOpacity={0.75}
            >
              <Text style={[styles.chipText, category === c && styles.chipTextActive]}>
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </FormField>

      {/* Icon picker */}
      <FormField label="Choose an Icon">
        <View style={styles.iconGrid}>
          {ICON_OPTIONS.map((opt, i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.iconOption,
                { backgroundColor: opt.color + '20' },
                selectedIcon === i && { borderWidth: 2, borderColor: opt.color },
              ]}
              onPress={() => onChangeIcon(i)}
              activeOpacity={0.75}
            >
              <Feather name={opt.name as any} size={20} color={opt.color} />
            </TouchableOpacity>
          ))}
        </View>
      </FormField>

      {/* Auto-save toggle + frequency */}
      <View style={styles.toggleCard}>
        <View style={styles.toggleRow}>
          <View>
            <Text style={styles.toggleTitle}>Enable automatic savings</Text>
            <Text style={styles.toggleSub}>Set up recurring transfers on a schedule.</Text>
          </View>
          <Switch
            value={autoSave}
            onValueChange={onChangeAutoSave}
            trackColor={{ false: colors.border, true: colors.navActive }}
            thumbColor={colors.white}
          />
        </View>

        {autoSave && (
          <>
            <View style={styles.divider} />
            <Text style={styles.freqLabel}>Frequency</Text>
            <View style={styles.freqRow}>
              {FREQUENCIES.map((f) => (
                <TouchableOpacity
                  key={f}
                  style={[styles.freqBtn, frequency === f && styles.freqBtnActive]}
                  onPress={() => onChangeFrequency(f)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.freqText, frequency === f && styles.freqTextActive]}>
                    {f}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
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
  currency: {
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
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.navActive, borderColor: colors.navActive },
  chipText: { fontSize: 13, color: colors.textGray, fontFamily: fonts.medium },
  chipTextActive: { color: colors.white, fontFamily: fonts.semiBold },

  // Icon grid
  iconGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: 4 },
  iconOption: { width: 52, height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },

  // Toggle card
  toggleCard: {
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
  toggleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  toggleTitle: { fontSize: 14, color: colors.textDark, fontFamily: fonts.semiBold, maxWidth: '75%' },
  toggleSub: { fontSize: 12, color: colors.textGray, fontFamily: fonts.regular, marginTop: 3, maxWidth: '80%' },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: spacing.md },
  freqLabel: { fontSize: 13, color: colors.textGray, fontFamily: fonts.medium, marginBottom: spacing.sm },
  freqRow: { flexDirection: 'row', gap: spacing.sm },
  freqBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  freqBtnActive: { backgroundColor: colors.navActive, borderColor: colors.navActive },
  freqText: { fontSize: 13, color: colors.textGray, fontFamily: fonts.medium },
  freqTextActive: { color: colors.white, fontFamily: fonts.semiBold },
});
