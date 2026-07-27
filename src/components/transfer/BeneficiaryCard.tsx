import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, fonts, spacing } from '../../theme';

export interface Beneficiary {
  id: string;
  name: string;
  bank: string;
  accountNumber: string;
  initials?: string;
  avatarColor?: string;
}

interface Props {
  item: Beneficiary;
  onPress: (item: Beneficiary) => void;
}

const AVATAR_PALETTE = [
  '#4a72ff', '#1FC98C', '#f07048', '#b06bff', '#f0b428',
];

export default function BeneficiaryCard({ item, onPress }: Props) {
  const initials = item.initials ?? item.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const avatarBg = item.avatarColor ?? AVATAR_PALETTE[item.id.charCodeAt(0) % AVATAR_PALETTE.length];

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7} onPress={() => onPress(item)}>
      {/* Avatar */}
      <View style={[styles.avatar, { backgroundColor: avatarBg }]}>
        <Text style={styles.initials}>{initials}</Text>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.sub} numberOfLines={1}>{item.bank} · {item.accountNumber}</Text>
      </View>

      <Feather name="chevron-right" size={18} color={colors.textGray} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: 10,
    
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  initials: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: '#fff',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    fontFamily: fonts.semiBold,
    color: colors.textDark,
    marginBottom: 3,
  },
  sub: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.textGray,
  },
});
