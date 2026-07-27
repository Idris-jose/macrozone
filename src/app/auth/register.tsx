import React from 'react';
import RegisterScreen from '@/screens/RegisterScreen';
import { router } from 'expo-router';

export default function Register() {
  return (
    <RegisterScreen
      onLogin={() => router.push('/home')}
      onCreateAccount={() => {}}
    />
  );
}