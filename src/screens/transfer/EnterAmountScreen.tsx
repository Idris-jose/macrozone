import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import NumPad from '../../components/transfer/NumPad';
import { colors, fonts, radius, spacing } from '../../theme';

export default function EnterAmountScreen() {
  const { recipientName, recipientBank, accountNumber } = useLocalSearchParams<{
    recipientName: string;
    recipientBank: string;
    accountNumber: string;
  }>();

  const [amount, setAmount] = useState('0');

  const handleKey = (key: string) => {
    setAmount(prev => {
      if (key === 'del') {
        if (prev.length <= 1) return '0';
        return prev.slice(0, -1);
      }
      if (key === '.') {
        if (prev.includes('.')) return prev;
        return prev + '.';
      }
      if (prev === '0' && key !== '.') return key;
      if (prev.includes('.') && prev.split('.')[1].length >= 2) return prev;
      return prev + key;
    });
  };

  const handleNext = () => {
    router.push({
      pathname: '/(transfer)/enter-pin',
      params: {
        recipientName,
        recipientBank,
        accountNumber,
        amount,
      },
    });
  };

  const displayAmount = parseFloat(amount || '0');
  const canProceed = parseFloat(amount) > 0;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Send Money</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Recipient pill */}
      <View style={styles.recipientRow}>
        <View style={styles.recipientAvatar}>
          <Text style={styles.recipientInitials}>
            {(recipientName as string)
              .split(' ')
              .map((w: string) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </Text>
        </View>
        <View>
          <Text style={styles.recipientName}>{recipientName}</Text>
          <Text style={styles.recipientSub}>{recipientBank} · {accountNumber}</Text>
        </View>
      </View>

      {/* Amount display */}
      <View style={styles.amountContainer}>
        <Text style={styles.currency}>₦</Text>
        <Text style={styles.amountText} numberOfLines={1} adjustsFontSizeToFit>
          {amount}
        </Text>
      </View>
      <Text style={styles.amountHint}>Enter amount to send</Text>

      {/* Quick amounts */}
      <View style={styles.quickRow}>
        {['5000', '10000', '20000', '50000'].map(q => (
          <TouchableOpacity
            key={q}
            style={styles.quickChip}
            onPress={() => setAmount(q)}
          >
            <Text style={styles.quickChipText}>₦{q}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* NumPad */}
      <View style={styles.padWrapper}>
        <NumPad onKey={handleKey} showDecimal />
      </View>

      {/* Send Money Button */}
      <TouchableOpacity
        style={[styles.sendBtn, !canProceed && styles.sendBtnDisabled]}
        disabled={!canProceed}
        activeOpacity={0.85}
        onPress={handleNext}
      >
        <Text style={styles.sendBtnText}>
          {canProceed ? `Send` : 'Enter Amount'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: 56,
    paddingBottom: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontFamily: fonts.bold,
    color: colors.textDark,
  },
  recipientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  recipientAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.cardBlueStart,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  recipientInitials: {
    fontSize: 13,
    fontFamily: fonts.bold,
    color: '#fff',
  },
  recipientName: {
    fontSize: 14,
    fontFamily: fonts.semiBold,
    color: colors.textDark,
  },
  recipientSub: {
    fontSize: 11,
    fontFamily: fonts.regular,
    color: colors.textGray,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginTop: 28,
    marginHorizontal: 24,
  },
  currency: {
    fontSize: 36,
    fontFamily: fonts.bold,
    color: colors.textDark,
    marginBottom: 8,
    marginRight: 4,
  },
  amountText: {
    fontSize: 72,
    fontFamily: fonts.bold,
    color: colors.textDark,
    letterSpacing: -2,
    maxWidth: '80%',
  },
  amountHint: {
    textAlign: 'center',
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.textGray,
    marginTop: 6,
    marginBottom: 16,
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
  },
  quickChip: {
    backgroundColor: '#eef1ff',
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  quickChipText: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
    color: colors.cardBlueStart,
  },
  padWrapper: {
    flex: 1,
    paddingHorizontal: spacing.md,
    justifyContent: 'flex-end',
    marginBottom: 12,
  },
  sendBtn: {
    marginHorizontal: spacing.md,
    marginBottom: 32,
    backgroundColor: colors.cardBlueStart,
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: colors.cardBlueStart,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  sendBtnDisabled: {
    backgroundColor: '#c8cfe8',
    shadowOpacity: 0,
    elevation: 0,
  },
  sendBtnText: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.white,
    letterSpacing: 0.3,
  },
});
