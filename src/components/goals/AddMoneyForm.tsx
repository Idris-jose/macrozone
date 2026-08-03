/**
 * AddMoneyForm
 * The amount selector (display + ±stepper + quick chips) and the
 * payment method picker used on the Add Money screen.
 */
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, radius, spacing } from '../../theme';
import { formatMoney } from '../../data/goalsData';

const QUICK_AMOUNTS = [5000, 10_000, 20_000, 50_000];

const PAYMENT_METHODS = [
  { id: 'wallet', label: 'Wallet Balance', detail: 'Balance $450.00', icon: 'credit-card' },
  { id: 'bank',   label: 'Bank Account',   detail: '•••• 4821',       icon: 'briefcase'   },
] as const;

type Props = {
  amount: number;
  selectedPayment: string;
  onAdjust: (delta: number) => void;
  onQuickAmount: (v: number) => void;
  onSelectPayment: (id: string) => void;
};

export default function AddMoneyForm({
  amount,
  selectedPayment,
  onAdjust,
  onQuickAmount,
  onSelectPayment,
}: Props) {
  return (
    <>
      {/* ── Amount selector ── */}
      <View style={styles.amountCard}>
        <Text style={styles.amountLabel}>Amount</Text>

        <View style={styles.amountRow}>
          <TouchableOpacity style={styles.adjBtn} onPress={() => onAdjust(-5000)} activeOpacity={0.7}>
            <Feather name="minus" size={18} color={colors.navActive} />
          </TouchableOpacity>
          <Text style={styles.amountDisplay}>${formatMoney(amount)}</Text>
          <TouchableOpacity style={styles.adjBtn} onPress={() => onAdjust(5000)} activeOpacity={0.7}>
            <Feather name="plus" size={18} color={colors.navActive} />
          </TouchableOpacity>
        </View>

        <View style={styles.chipsRow}>
          {QUICK_AMOUNTS.map((v) => (
            <TouchableOpacity
              key={v}
              style={[styles.chip, amount === v && styles.chipActive]}
              onPress={() => onQuickAmount(v)}
              activeOpacity={0.75}
            >
              <Text style={[styles.chipText, amount === v && styles.chipTextActive]}>
                +{v >= 1000 ? `${v / 1000}k` : v}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* ── Payment method ── */}
      <Text style={styles.sectionTitle}>Payment Method</Text>

      {PAYMENT_METHODS.map((m) => {
        const active = selectedPayment === m.id;
        return (
          <TouchableOpacity
            key={m.id}
            style={[styles.paymentRow, active && styles.paymentRowActive]}
            activeOpacity={0.8}
            onPress={() => onSelectPayment(m.id)}
          >
            <View style={[styles.payIcon, active && styles.payIconActive]}>
              <Feather
                name={m.icon as any}
                size={16}
                color={active ? colors.navActive : colors.textGray}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.payLabel}>{m.label}</Text>
              <Text style={styles.payDetail}>{m.detail}</Text>
            </View>
            <View style={[styles.radioOuter, active && styles.radioOuterActive]}>
              {active && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        );
      })}
    </>
  );
}

const styles = StyleSheet.create({
  // Amount card
  amountCard: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  amountLabel: {
    fontSize: 13,
    color: colors.textGray,
    fontFamily: fonts.medium,
    alignSelf: 'flex-start',
    marginBottom: spacing.sm,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  adjBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.navActive + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  amountDisplay: { fontSize: 36, color: colors.textDark, fontFamily: fonts.bold },
  chipsRow: { flexDirection: 'row', gap: spacing.sm },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.navActive, borderColor: colors.navActive },
  chipText: { fontSize: 13, color: colors.textGray, fontFamily: fonts.medium },
  chipTextActive: { color: colors.white, fontFamily: fonts.semiBold },

  // Section title
  sectionTitle: {
    fontSize: 15,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
    marginBottom: spacing.sm,
  },

  // Payment rows
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1.5,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  paymentRowActive: { borderColor: colors.navActive },
  payIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  payIconActive: { backgroundColor: colors.navActive + '20' },
  payLabel: { fontSize: 14, color: colors.textDark, fontFamily: fonts.semiBold },
  payDetail: { fontSize: 12, color: colors.textGray, fontFamily: fonts.regular, marginTop: 2 },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: { borderColor: colors.navActive },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.navActive },
});
