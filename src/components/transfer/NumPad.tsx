import { Feather } from '@expo/vector-icons';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, fonts } from '../../theme';

type KeyType = '1'|'2'|'3'|'4'|'5'|'6'|'7'|'8'|'9'|'0'|'.'|'del'|'';

interface Props {
  onKey: (key: KeyType) => void;
  /** Show decimal point key (amount mode) or empty left key (PIN mode) */
  showDecimal?: boolean;
}

const ROWS: KeyType[][] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['.',  '0', 'del'],
];

export default function NumPad({ onKey, showDecimal = false }: Props) {
  return (
    <View style={styles.container}>
      {ROWS.map((row, ri) => (
        <View key={ri} style={styles.row}>
          {row.map((key) => {
            if (key === '.' && !showDecimal) {
              return <View key={key} style={styles.keyEmpty} />;
            }
            if (key === 'del') {
              return (
                <TouchableOpacity
                  key={key}
                  style={styles.key}
                  activeOpacity={0.6}
                  onPress={() => onKey('del')}
                >
                  <Feather name="delete" size={22} color={colors.textDark} />
                </TouchableOpacity>
              );
            }
            return (
              <TouchableOpacity
                key={key}
                style={styles.key}
                activeOpacity={0.6}
                onPress={() => onKey(key as KeyType)}
              >
                <Text style={styles.keyText}>{key}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  key: {
    flex: 1,
    marginHorizontal: 6,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#f4f5fb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyEmpty: {
    flex: 1,
    marginHorizontal: 6,
    height: 64,
  },
  keyText: {
    fontSize: 22,
    fontFamily: fonts.semiBold,
    color: colors.textDark,
  },
});
