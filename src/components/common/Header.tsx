import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, fonts } from '../../theme';

export default function Header({ name = 'Jose', avatarUri }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.greetingSmall}>Good evening,</Text>
        <Text style={styles.greetingName}>{name} 👋</Text>
      </View>

      <View style={styles.rightIcons}>
        <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
          <Feather name="bell" size={20} color={colors.textDark} />
          <View style={styles.dot} />
        </TouchableOpacity>

        <View style={styles.avatar}>
          {avatarUri ? (
            <Image source={{ uri: avatarUri }} style={styles.avatarImg} />
          ) : (
            <View style={styles.avatarFallback} />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  greetingSmall: {
    fontSize: 13,
    color: colors.textGray,
    fontFamily: fonts.regular,
  },
  greetingName: {
    fontSize: 20,
    color: colors.textDark,
    marginTop: 2,
    fontFamily: fonts.bold,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  dot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF4D4D',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#D8DBE8',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  avatarFallback: {
    flex: 1,
    backgroundColor: '#D8DBE8',
  },
});