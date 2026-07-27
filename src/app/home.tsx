import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import HomeHeader from '@/components/common/HomeHeader';

export default function Home() {
  return (
    <View style={styles.container}>
      <HomeHeader />
      <View style={styles.content}>
        <Text style={styles.title}>Welcome to MacroZone</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontFamily: 'InstrumentSans_700Bold',
    color: '#1a1a2e',
  },
});
