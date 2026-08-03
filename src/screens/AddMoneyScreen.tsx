import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, fonts, radius, spacing } from '../theme';

// ─── Data (same map as GoalDetailScreen) ─────────────────────────────────────
const GOALS_MAP: Record<
  string,
  { name: string; saved: number; target: number; color: string; icon: string }
> = {
  '1': { name: 'MacBook Pro', saved: 850, target: 1250, color: '#3A5CFF', icon: 'monitor' },
  '2': { name: 'iPhone 16 Pro', saved: 340, target: 1000, color: '#8B5CF6', icon: 'smartphone' },
  '3': { name: 'Emergency Fund', saved: 1200, target: 5000, color: '#1FC98C', icon: 'shield' },
  '4': { name: 'Vacation – Bali', saved: 600, target: 2000, color: '#F59E0B', icon: 'sun' },
};

const QUICK_AMOUNTS = [5000, 10000, 20000, 50000];

const PAYMENT_METHODS = [
  { id: 'wallet', label: 'Wallet Balance', detail: 'Balance $450.00', icon: 'credit-card' },
  { id: 'bank', label: 'Bank Account', detail: '•••• 4821', icon: 'briefcase' },
];

function formatMoney(n: number) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 0 });
}

export default function AddMoneyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const goal = GOALS_MAP[id ?? '1'];

  const [amount, setAmount] = useState(50000);
  const [selectedPayment, setSelectedPayment] = useState('wallet');

  if (!goal) return null;

  const pct = Math.min(goal.saved / goal.target, 1);
  const newPct = Math.min((goal.saved + amount) / goal.target, 1);

  const handleQuick = (v: number) => setAmount(v);
  const adjust = (delta: number) =>
    setAmount((prev) => Math.max(0, prev + delta));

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
          <Text style={styles.headerTitle}>Add Money</Text>
          <TouchableOpacity style={styles.bellBtn} activeOpacity={0.7}>
            <Feather name="bell" size={20} color={colors.textDark} />
            <View style={styles.bellDot} />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >

          {/* ── Amount display ── */}
          <View style={styles.amountSection}>
            <Text style={styles.amountLabel}>Amount</Text>
            <View style={styles.amountRow}>
             <TextInput
               value={amount ? amount.toString() : ''}
               onChangeText={(val) => setAmount(Number(val.replace(/[^0-9]/g, '')) || 0)}
               keyboardType="number-pad"
               style={styles.amountInput}
             />
            </View>

            {/* Quick chips */}
            <View style={styles.chipsRow}>
              {QUICK_AMOUNTS.map((v) => (
                <TouchableOpacity
                  key={v}
                  style={[
                    styles.chip,
                    amount === v && styles.chipActive,
                  ]}
                  onPress={() => handleQuick(v)}
                  activeOpacity={0.75}
                >
                  <Text
                    style={[
                      styles.chipText,
                      amount === v && styles.chipTextActive,
                    ]}
                  >
                    +{v >= 1000 ? `${v / 1000}k` : v}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* ── Payment method ── */}
          <Text style={styles.sectionTitle}>Payment Method</Text>
          {PAYMENT_METHODS.map((m) => (
            <TouchableOpacity
              key={m.id}
              style={[
                styles.paymentRow,
                selectedPayment === m.id && styles.paymentRowActive,
              ]}
              activeOpacity={0.8}
              onPress={() => setSelectedPayment(m.id)}
            >
              <View
                style={[
                  styles.paymentIcon,
                  selectedPayment === m.id && {
                    backgroundColor: colors.navActive + '20',
                  },
                ]}
              >
                <Feather
                  name={m.icon as any}
                  size={16}
                  color={
                    selectedPayment === m.id ? colors.navActive : colors.textGray
                  }
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.paymentLabel}>{m.label}</Text>
                <Text style={styles.paymentDetail}>{m.detail}</Text>
              </View>
              <View
                style={[
                  styles.radioOuter,
                  selectedPayment === m.id && styles.radioOuterActive,
                ]}
              >
                {selectedPayment === m.id && (
                  <View style={styles.radioInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}

          {/* ── Deposit button ── */}
          <TouchableOpacity
            style={styles.depositBtn}
            activeOpacity={0.85}
            onPress={() => {
              router.push({
                pathname: '/enter-pin',
                params: {
                  amount: amount.toString(),
                  recipientName: goal?.name ? `Goal: ${goal.name}` : 'Goal Savings',
                  recipientBank: 'MacroZone Wallet',
                  accountNumber: `Goal #${id ?? '1'}`,
                },
              });
            }}
          >
            <Feather name="arrow-up-circle" size={18} color={colors.white} />
            <Text style={styles.depositBtnText}>Deposit Money</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: spacing.lg, paddingBottom: 40 },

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

  // Goal card
  goalCard: {
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  goalCardLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  goalIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  goalCardName: { fontSize: 14, color: colors.white, fontFamily: fonts.semiBold },
  goalCardSaved: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    fontFamily: fonts.regular,
    marginTop: 2,
  },
  goalCardPct: { fontSize: 20, color: colors.white, fontFamily: fonts.bold },

  // Progress preview
  previewTrackWrap: { marginBottom: spacing.md },
  previewTrack: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    overflow: 'hidden',
    position: 'relative',
  },
  previewFillBase: { position: 'absolute', left: 0, top: 0, height: '100%', borderRadius: radius.pill },
  previewFillNew: {
    position: 'absolute',
    top: 0,
    height: '100%',
    backgroundColor: colors.green,
    borderRadius: radius.pill,
    opacity: 0.6,
  },
  previewLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  previewLabel: { fontSize: 11, color: colors.textGray, fontFamily: fonts.regular },
  previewLabelRight: { fontSize: 11, color: colors.textGray, fontFamily: fonts.regular },

  // Amount
  amountSection: {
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
  amountAdjust: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.navActive + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  amountInput: {
    fontSize: 36,
    color: colors.textDark,
    fontFamily: fonts.bold,
    textAlign: 'center',
    minWidth: 120,
  },
  chipsRow: { flexDirection: 'row', gap: spacing.sm },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.navActive,
    borderColor: colors.navActive,
  },
  chipText: {
    fontSize: 13,
    color: colors.textGray,
    fontFamily: fonts.medium,
  },
  chipTextActive: { color: colors.white, fontFamily: fonts.semiBold },

  // Payment method
  sectionTitle: {
    fontSize: 15,
    color: colors.textDark,
    fontFamily: fonts.semiBold,
    marginBottom: spacing.sm,
  },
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
  paymentRowActive: {
    borderColor: colors.navActive,
  },
  paymentIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  paymentLabel: { fontSize: 14, color: colors.textDark, fontFamily: fonts.semiBold },
  paymentDetail: { fontSize: 12, color: colors.textGray, fontFamily: fonts.regular, marginTop: 2 },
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
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.navActive,
  },

  // Deposit button
  depositBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.navActive,
    borderRadius: radius.pill,
    paddingVertical: 16,
    gap: 8,
    marginTop: spacing.md,
  },
  depositBtnText: {
    fontSize: 16,
    color: colors.white,
    fontFamily: fonts.semiBold,
    marginLeft: 4,
  },
});
