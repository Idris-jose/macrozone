import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import NumPad from '../../components/transfer/NumPad';
import PinDots from '../../components/transfer/PinDots';
import ConfirmPaymentSheet, { ConfirmPaymentData } from '../../components/transfer/ConfirmPaymentSheet';
import PaymentSuccessSheet, { SuccessData } from '../../components/transfer/PaymentSuccessSheet';
import { colors, fonts, radius, spacing } from '../../theme';

const PIN_LENGTH = 6;

export default function EnterPinScreen() {
  const { recipientName, recipientBank, accountNumber, amount } = useLocalSearchParams<{
    recipientName: string;
    recipientBank: string;
    accountNumber: string;
    amount: string;
  }>();

  const [pin, setPin] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (pin.length === PIN_LENGTH) {
      // Auto-show confirm after brief delay
      setTimeout(() => setShowConfirm(true), 200);
    }
  }, [pin]);

  const handleKey = (key: string) => {
    setError('');
    if (key === 'del') {
      setPin(p => p.slice(0, -1));
      return;
    }
    if (pin.length < PIN_LENGTH) {
      setPin(p => p + key);
    }
  };

  const triggerShake = () => {
    shakeAnim.setValue(0);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10,  duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 8,   duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8,  duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0,   duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const handleConfirm = () => {
    // Simulate PIN check — accept any 6-digit PIN for demo
    setShowConfirm(false);
    setTimeout(() => setShowSuccess(true), 300);
  };

  const handleConfirmClose = () => {
    setShowConfirm(false);
    setPin('');
    setError('Cancelled — please re-enter your PIN.');
    triggerShake();
  };

  const handleContinue = () => {
    setShowSuccess(false);
    // Navigate back to home
    router.replace('/');
  };

  const confirmData: ConfirmPaymentData = {
    recipientName: recipientName as string,
    recipientBank: recipientBank as string,
    accountNumber: accountNumber as string,
    amount: parseFloat(amount as string).toFixed(2),
    fee: 'Free',
  };

  const successData: SuccessData = {
    recipientName: recipientName as string,
    recipientBank: recipientBank as string,
    amount: parseFloat(amount as string).toFixed(2),
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Feather name="arrow-left" size={20} color={colors.textDark} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enter PIN</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* Amount display */}
      <View style={styles.amountSection}>
        <View style={styles.amountBubble}>
          <Text style={styles.amountLabel}>Sending</Text>
          <Text style={styles.amountValue}>${parseFloat(amount as string)}</Text>
          <Text style={styles.amountTo}>to {recipientName}</Text>
        </View>
      </View>

      {/* PIN instruction */}
      <Text style={styles.pinTitle}>Enter Transaction PIN</Text>
      <Text style={styles.pinSub}>Enter your 6-digit security PIN</Text>

      {/* PIN dots (shake on error) */}
      <Animated.View style={[styles.dotsWrapper, { transform: [{ translateX: shakeAnim }] }]}>
        <PinDots length={PIN_LENGTH} filled={pin.length} />
      </Animated.View>

      {/* Error */}
      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}

      {/* Numpad */}
      <View style={styles.padWrapper}>
        <NumPad onKey={handleKey} showDecimal={false} />
      </View>

      {/* Confirm Payment bottom sheet */}
      <ConfirmPaymentSheet
        visible={showConfirm}
        onClose={handleConfirmClose}
        onConfirm={handleConfirm}
        data={confirmData}
      />

      {/* Success bottom sheet */}
      <PaymentSuccessSheet
        visible={showSuccess}
        onClose={() => setShowSuccess(false)}
        onContinue={handleContinue}
        data={successData}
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
  amountSection: {
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 24,
    paddingHorizontal: spacing.lg,
  },
  amountBubble: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    width: '100%',
 
  },
  amountLabel: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.textGray,
    marginBottom: 4,
  },
  amountValue: {
    fontSize: 40,
    fontFamily: fonts.bold,
    color: colors.textDark,
    letterSpacing: -1,
  },
  amountTo: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.textGray,
    marginTop: 4,
  },
  pinTitle: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 6,
  },
  pinSub: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.textGray,
    textAlign: 'center',
    marginBottom: 20,
  },
  dotsWrapper: {
    marginBottom: 12,
    paddingHorizontal: spacing.lg,
  },
  errorText: {
    textAlign: 'center',
    fontSize: 13,
    fontFamily: fonts.regular,
    color: '#e05252',
    marginBottom: 10,
  },
  padWrapper: {
    flex: 1,
    paddingHorizontal: spacing.md,
    justifyContent: 'flex-end',
    paddingBottom: 32,
  },
});
