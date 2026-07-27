import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import BeneficiaryCard, { Beneficiary } from '../../components/transfer/BeneficiaryCard';
import { colors, fonts, spacing } from '../../theme';

const ALL_BENEFICIARIES: Beneficiary[] = [
  { id: '1', name: 'James Baxter',    bank: 'GTBank',      accountNumber: '0123456789' },
  { id: '2', name: 'Sarah Connor',    bank: 'Access Bank', accountNumber: '0987654321' },
  { id: '3', name: 'Leke Adeyemi',    bank: 'Zenith Bank', accountNumber: '1234509876' },
  { id: '4', name: 'Fatima Aliyu',    bank: 'First Bank',  accountNumber: '0112233445' },
  { id: '5', name: 'Chidi Okonkwo',   bank: 'UBA',         accountNumber: '0556677889' },
  { id: '6', name: 'Amara Nwosu',     bank: 'Kuda Bank',   accountNumber: '0443322110' },
  { id: '7', name: 'Tunde Balogun',   bank: 'Opay',        accountNumber: '0778899001' },
  { id: '8', name: 'Grace Eze',       bank: 'GTBank',      accountNumber: '0334455667' },
  { id: '9', name: 'Emeka Obi',       bank: 'Access Bank', accountNumber: '0665544332' },
];

export default function BeneficiariesScreen() {
  const [query, setQuery] = useState('');

  const filtered = ALL_BENEFICIARIES.filter(b =>
    b.name.toLowerCase().includes(query.toLowerCase()) ||
    b.bank.toLowerCase().includes(query.toLowerCase()) ||
    b.accountNumber.includes(query)
  );

  const handleSelect = (item: Beneficiary) => {
    router.push({
      pathname: '/(transfer)/enter-amount',
      params: {
        recipientName: item.name,
        recipientBank: item.bank,
        accountNumber: item.accountNumber,
      },
    });
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Beneficiaries</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Search */}
      <View style={styles.searchWrapper}>
        <Feather name="search" size={18} color={colors.textGray} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search name, bank or account"
          placeholderTextColor={colors.textGray}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Feather name="x" size={16} color={colors.textGray} />
          </TouchableOpacity>
        )}
      </View>

      {/* Count */}
      <Text style={styles.countText}>
        {filtered.length} {filtered.length === 1 ? 'beneficiary' : 'beneficiaries'}
      </Text>

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <BeneficiaryCard item={item} onPress={handleSelect} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Feather name="users" size={42} color={colors.border} />
            <Text style={styles.emptyText}>No beneficiaries found</Text>
          </View>
        }
      />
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
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 14,
    marginHorizontal: spacing.md,
    marginTop: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textDark,
  },
  countText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.textGray,
    marginHorizontal: spacing.md,
    marginTop: 14,
    marginBottom: 10,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: 40,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.textGray,
  },
});
