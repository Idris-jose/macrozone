import React from 'react';
import OnboardingScreen from '../screens/OnboardingScreen';
import { router } from 'expo-router';

export default function App() {
  return (
    <OnboardingScreen onDone={() => router.replace('/auth/login')} />
  );
}
