import React from 'react';
import { router } from 'expo-router';
import LoginScreen from '../../screens/LoginScreen';

export default function Login() {
  return (
    <LoginScreen
      onLogin={() => router.replace('/dashboard')}
      onForgotPassword={() => router.push('/auth/auth-axillary/forgot-password')}
      onCreateAccount={() => router.push('/auth/register')}
    />
  );
}