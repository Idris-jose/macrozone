import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, fonts } from '../../theme';

interface Props {
  accountNumber: string;
  onAccountNumberChange: (text: string) => void;
  selectedBank: string;
  onBankSelect: (bank: string) => void;
  resolvedName?: string;
  loading?: boolean;
  banks?: string[];
}

const DEFAULT_BANKS = [
  'Access Bank',
  'GTBank',
  'First Bank',
  'Zenith Bank',
  'UBA',
  'Kuda Bank',
  'Opay',
];

export default function RecipientInput({
  accountNumber,
  onAccountNumberChange,
  selectedBank,
  onBankSelect,
  resolvedName,
  loading = false,
  banks = DEFAULT_BANKS,
}: Props) {
  const [bankDropdownOpen, setBankDropdownOpen] = useState(false);

  const handleSelectBank = (bank: string) => {
    onBankSelect(bank);
    setBankDropdownOpen(false);
  };

  return (
    <View style={styles.container}>
      {/* Account Number Field */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Account Number</Text>
        <View style={styles.inputWrapper}>
          <Feather name="credit-card" size={18} color={colors.textGray} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Enter 10-digit account number"
            placeholderTextColor={colors.textGray}
            keyboardType="number-pad"
            maxLength={10}
            value={accountNumber}
            onChangeText={onAccountNumberChange}
          />
          {accountNumber.length === 10 && (
            <Feather name="check-circle" size={18} color={colors.green} />
          )}
        </View>
      </View>

      {/* Select Bank Field */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Select Bank</Text>
        <TouchableOpacity
          style={styles.inputWrapper}
          activeOpacity={0.7}
          onPress={() => setBankDropdownOpen((v) => !v)}
        >
          <Feather name="layers" size={18} color={colors.textGray} style={styles.inputIcon} />
          <Text style={[styles.dropdownText, !selectedBank && { color: colors.textGray }]}>
            {selectedBank || 'Choose bank'}
          </Text>
          <Feather
            name={bankDropdownOpen ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={colors.textGray}
          />
        </TouchableOpacity>

        {bankDropdownOpen && (
          <View style={styles.dropdown}>
            {banks.map((bank) => (
              <TouchableOpacity
                key={bank}
                style={styles.dropdownItem}
                onPress={() => handleSelectBank(bank)}
              >
                <Text
                  style={[
                    styles.dropdownItemText,
                    selectedBank === bank && styles.dropdownItemActive,
                  ]}
                >
                  {bank}
                </Text>
                {selectedBank === bank && (
                  <Feather name="check" size={14} color={colors.cardBlueStart} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Resolved Recipient Name Card */}
      {loading && (
        <View style={styles.resolvedBox}>
          <Text style={styles.resolvingText}>Resolving account name…</Text>
        </View>
      )}
      {resolvedName ? (
        <View style={styles.resolvedBox}>
          <Text style={styles.resolvedName}>{resolvedName}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  fieldGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
    color: colors.textDark,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 14,
    height: 52,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.textDark,
  },
  dropdownText: {
    flex: 1,
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.textDark,
  },
  dropdown: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginTop: 6,
    overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dropdownItemText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textDark,
  },
  dropdownItemActive: {
    fontFamily: fonts.semiBold,
    color: colors.cardBlueStart,
  },
  resolvedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.green,
    backgroundColor: colors.greenLight,
    borderRadius: 12,
    padding: 12,
    marginBottom: 18,
  },
  resolvedName: {
    fontSize: 14,
    textAlign: 'center',
    fontFamily: fonts.medium,
    color: colors.green,
    flex: 1,
  },
  resolvingText: {
    fontSize: 13,
    textAlign: 'center',
    fontFamily: fonts.regular,
    color: colors.textGray,
    flex: 1,
  },
});
