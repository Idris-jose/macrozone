import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomSheet from '../common/BottomSheet';
import { colors, fonts, spacing } from '../../theme';

export interface SuccessData {
  recipientName: string;
  recipientBank: string;
  amount: string;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  onContinue: () => void;
  data: SuccessData;
}

export default function PaymentSuccessSheet({ visible, onClose, onContinue, data }: Props) {
  const checkScale = useRef(new Animated.Value(0)).current;
  const cardScale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.delay(200),
        Animated.parallel([
          Animated.spring(cardScale, { toValue: 1, useNativeDriver: true, damping: 18, stiffness: 200 }),
          Animated.spring(checkScale, { toValue: 1, useNativeDriver: true, damping: 14, stiffness: 220 }),
        ]),
      ]).start();
    } else {
      checkScale.setValue(0);
      cardScale.setValue(0.85);
    }
  }, [visible]);

  const recipientName = data?.recipientName || 'Transfer';
  const initials = recipientName
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <BottomSheet visible={visible} onClose={onClose} sheetHeight={450}>
      {/* Success card */}
      <Animated.View style={[styles.successCardWrapper, { transform: [{ scale: cardScale }] }]}>
        <LinearGradient
          colors={['#1FC98C', '#0faf78']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.successCard}
        >
          {/* Decorative circles */}
          <View style={styles.circle1} />
          <View style={styles.circle2} />

          {/* Check icon */}
          <Animated.View style={[styles.checkBubble, { transform: [{ scale: checkScale }] }]}>
            <Feather name="check" size={28} color={colors.green} />
          </Animated.View>

          {/* Recipient info */}
          <Text style={styles.successName}>{data.recipientName}</Text>
          <Text style={styles.successBank}>{data.recipientBank}</Text>

          {/* Amount */}
          <Text style={styles.successAmount}>${data.amount}</Text>
          <Text style={styles.successLabel}>sent successfully</Text>
        </LinearGradient>
      </Animated.View>

      {/* Heading */}
      <Text style={styles.heading}>Transfer Successful! 🎉</Text>
      <Text style={styles.subheading}>
        Your money is on its way to {data.recipientName}.
      </Text>

      {/* Continue button */}
      <TouchableOpacity style={styles.btnWrapper} activeOpacity={0.85} onPress={onContinue}>
        <LinearGradient
          colors={['#2a52e8', '#4a72ff']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.btn}
        >
          <Text style={styles.btnText}>Continue</Text>
        </LinearGradient>
      </TouchableOpacity>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  successCardWrapper: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: colors.green,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  successCard: {
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    overflow: 'hidden',
  },
  circle1: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -40,
    right: -40,
  },
  circle2: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.07)',
    bottom: -30,
    left: -20,
  },
  checkBubble: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  successName: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: '#fff',
    marginBottom: 2,
  },
  successBank: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 12,
  },
  successAmount: {
    fontSize: 32,
    fontFamily: fonts.bold,
    color: '#fff',
    letterSpacing: -0.5,
  },
  successLabel: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  heading: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 6,
  },
  subheading: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.textGray,
    textAlign: 'center',
    marginBottom: 20,
  },
  btnWrapper: {
    borderRadius: 50,
    overflow: 'hidden',
    marginBottom: 0,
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
