import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomSheet from '../common/BottomSheet';
import SlideToPay from './Slidetopay';
import { colors, fonts, spacing } from '../../theme';

export interface ConfirmPaymentData {
  recipientName: string;
  recipientBank: string;
  accountNumber: string;
  amount: string;
  fee?: string;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  data: ConfirmPaymentData;
}

export default function ConfirmPaymentSheet({ visible, onClose, onConfirm, data }: Props) {
  const AVATAR_PALETTE = ['#4a72ff', '#1FC98C', '#f07048', '#b06bff'];
  const recipientName = data?.recipientName || 'Transfer';
  const initials = recipientName
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const avatarBg = AVATAR_PALETTE[(recipientName.charCodeAt(0) || 0) % AVATAR_PALETTE.length];

  return (
    <BottomSheet visible={visible} onClose={onClose} sheetHeight={440}>
      {/* Title */}
      <Text style={styles.title}>Confirm Payment</Text>
      <Text style={styles.subtitle}>Please review your transfer details</Text>

      {/* Recipient card */}
      <View style={styles.recipientCard}>
        <View style={[styles.avatar, { backgroundColor: avatarBg }]}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.recipientInfo}>
          <Text style={styles.recipientName}>{data.recipientName}</Text>
          <View style={{ flexDirection: 'row',gap: 8 }}>
          <Text style={styles.recipientSub}>{data.recipientBank}</Text>
          <Text style={styles.recipientSub}>{data.accountNumber}</Text>
          </View>
        
        </View>
      </View>

      {/* Amount row */}
      <View style={styles.amountRow}>
        <Text style={styles.amountLabel}>Amount</Text>
        <Text style={styles.amountValue}>${data.amount}</Text>
      </View>

      {/* Fee row */}
      <View style={styles.feeRow}>
        <Text style={styles.feeLabel}>Transaction Fee</Text>
        <Text style={styles.feeValue}>{data.fee ?? 'Free'}</Text>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Total */}
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>${data.amount}</Text>
      </View>

      {/* Send Now */}
      <SlideToPay key={visible ? 'open' : 'closed'} onConfirm={onConfirm} label="Slide to Send" />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.textGray,
    textAlign: 'center',
    marginBottom: 20,
  },
  recipientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: 20,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    fontSize: 17,
    fontFamily: fonts.bold,
    color: '#fff',
  },
  recipientInfo: {
    flex: 1,
  },
  recipientName: {
    fontSize: 15,
    fontFamily: fonts.semiBold,
    color: colors.textDark,
    marginBottom: 2,
  },
  recipientSub: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.textGray,
    lineHeight: 18,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  amountLabel: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textGray,
  },
  amountValue: {
    fontSize: 14,
    fontFamily: fonts.semiBold,
    color: colors.textDark,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  feeLabel: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textGray,
  },
  feeValue: {
    fontSize: 14,
    fontFamily: fonts.semiBold,
    color: colors.green,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: 14,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  totalLabel: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.textDark,
  },
  totalValue: {
    fontSize: 20,
    fontFamily: fonts.bold,
    color: colors.cardBlueStart,
  },
  btnWrapper: {
    borderRadius: 50,
    overflow: 'hidden',
    shadowColor: colors.cardBlueStart,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  btn: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 50,
  },
  btnText: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: '#fff',
    letterSpacing: 0.3,
  },
});
