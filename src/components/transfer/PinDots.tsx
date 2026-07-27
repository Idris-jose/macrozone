import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../../theme';

interface Props {
  length: number;   // total number of dots (usually 6)
  filled: number;   // how many are filled
}

export default function PinDots({ length = 6, filled }: Props) {
  return (
    <View style={styles.row}>
      {Array.from({ length }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i < filled ? styles.dotFilled : styles.dotEmpty,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
  },
  dot: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  dotFilled: {
    backgroundColor: colors.cardBlueStart,
  },
  dotEmpty: {
    borderWidth: 2,
    borderColor: '#d0d4e8',
    backgroundColor: 'transparent',
  },
});
