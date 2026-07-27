import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BeneficiaryCard, { Beneficiary } from '../../components/transfer/BeneficiaryCard';
import RecipientInput from '../../components/transfer/RecipientInput';
import { colors, fonts, radius, spacing } from '../../theme';

const MOCK_RECENTS: Beneficiary[] = [
  { id: 'r1', name: 'James Baxter',   bank: 'GTBank',      accountNumber: '0123456789' },
  { id: 'r2', name: 'Sarah Connor',   bank: 'Access Bank', accountNumber: '0987654321' },
  { id: 'r3', name: 'Leke Adeyemi',   bank: 'Zenith Bank', accountNumber: '1234509876' },
];

const MOCK_BENEFICIARIES: Beneficiary[] = [
  { id: 'b1', name: 'Fatima Aliyu',   bank: 'First Bank',  accountNumber: '0112233445' },
  { id: 'b2', name: 'Chidi Okonkwo',  bank: 'UBA',         accountNumber: '0556677889' },
  { id: 'b3', name: 'Amara Nwosu',     bank: 'Kuda Bank',   accountNumber: '0443322110' },
  { id: 'b4', name: 'Tunde Balogun',   bank: 'Opay',        accountNumber: '0778899001' },
];

export default function SendMoneyScreen() {
  const [accountNumber, setAccountNumber] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [resolvedName, setResolvedName] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'recents' | 'beneficiaries'>('recents');

  // Auto-resolve name when 10 digits entered
  const handleAccountChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 10);
    setAccountNumber(cleaned);
    setResolvedName('');
    if (cleaned.length === 10 && selectedBank) {
      simulateResolve(cleaned);
    }
  };

  const handleBankSelect = (bank: string) => {
    setSelectedBank(bank);
    if (accountNumber.length === 10) simulateResolve(accountNumber);
  };

  const simulateResolve = (acct: string) => {
    setLoading(true);
    setTimeout(() => {
      setResolvedName('James Baxter');
      setLoading(false);
    }, 800);
  };

  const handleNext = () => {
    router.push({
      pathname: '/(transfer)/enter-amount',
      params: {
        recipientName: resolvedName || accountNumber,
        recipientBank: selectedBank,
        accountNumber,
      },
    });
  };

  const handleBeneficiaryPress = (item: Beneficiary) => {
    router.push({
      pathname: '/(transfer)/enter-amount',
      params: {
        recipientName: item.name,
        recipientBank: item.bank,
        accountNumber: item.accountNumber,
      },
    });
  };

  const canProceed = accountNumber.length === 10 && selectedBank && resolvedName;
  const currentList = activeTab === 'recents' ? MOCK_RECENTS : MOCK_BENEFICIARIES;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Send Money</Text>
       
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Recipient Input Component */}
        <RecipientInput
          accountNumber={accountNumber}
          onAccountNumberChange={handleAccountChange}
          selectedBank={selectedBank}
          onBankSelect={handleBankSelect}
          resolvedName={resolvedName}
          loading={loading}
        />

        {/* Next Button */}
        <TouchableOpacity
          style={[styles.nextBtn, !canProceed && styles.nextBtnDisabled]}
          disabled={!canProceed}
          activeOpacity={0.85}
          onPress={handleNext}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>

        {/* Switchable Tabs Section Header */}
        <View style={styles.tabsHeaderContainer}>
          <View style={styles.tabsRow}>
            <TouchableOpacity
              style={[styles.tabItem, activeTab === 'recents' && styles.tabItemActive]}
              onPress={() => setActiveTab('recents')}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabLabel, activeTab === 'recents' && styles.tabLabelActive]}>
                Recents
              </Text>
              {activeTab === 'recents' && <View style={styles.activeIndicator} />}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tabItem, activeTab === 'beneficiaries' && styles.tabItemActive]}
              onPress={() => setActiveTab('beneficiaries')}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabLabel, activeTab === 'beneficiaries' && styles.tabLabelActive]}>
                Saved Beneficiaries
              </Text>
              {activeTab === 'beneficiaries' && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          </View>

        
        </View>

        {/* List of active tab items */}
        {currentList.map(item => (
          <BeneficiaryCard key={item.id} item={item} onPress={handleBeneficiaryPress} />
        ))}

          <TouchableOpacity style={{justifyContent: 'center', padding: 10, alignItems: 'center'}} onPress={() => router.push('/(transfer)/beneficiaries')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
      </ScrollView>
      
    </KeyboardAvoidingView>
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
  allBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#eef1ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  allBtnText: {
    fontSize: 12,
    fontFamily: fonts.semiBold,
    color: colors.cardBlueStart,
  },
  scroll: { flex: 1 },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: 40,
  },
  nextBtn: {
    backgroundColor: colors.cardBlueStart,
    borderRadius: radius.pill,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 24,
    shadowColor: colors.cardBlueStart,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  nextBtnDisabled: {
    backgroundColor: '#c8cfe8',
    shadowOpacity: 0,
    elevation: 0,
  },
  nextBtnText: {
    fontSize: 16,
    fontFamily: fonts.semiBold,
    color: colors.white,
    letterSpacing: 0.3,
  },
  tabsHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 4,
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent:'center',
    alignItems:'center',
    gap: 20,
  },
  tabItem: {
    paddingVertical: 6,
    position: 'relative',
  },
  tabItemActive: {},
  tabLabel: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.textGray,
  },
  tabLabelActive: {
    fontSize: 14,
    fontFamily: fonts.semiBold,
    color: colors.cardBlueStart,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -5,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: colors.cardBlueStart,
    borderRadius: 2,
  },
  seeAll: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
    color: colors.cardBlueStart,
  },
});
