import React, { useState } from 'react';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);

  if (showOnboarding) {
    return <OnboardingScreen onDone={() => setShowOnboarding(false)} />;
  }

  return (
    <LoginScreen
      onLogin={() => console.log('Login pressed')}
      onCreateAccount={() => console.log('Create account pressed')}
    />
  );
}
