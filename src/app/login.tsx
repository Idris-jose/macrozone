import React, { useState } from 'react';
import { router } from 'expo-router';
import LoginScreen from '../screens/LoginScreen';

export default function Login() {
  return (
    <LoginScreen
      onLogin={() => router.push('/home')}
      onForgotPassword={() => router.push('/forgot-password')}
      onGooglePress={() => {}}
      onFacebookPress={() => {}}
      onRegisterPress={() => router.push('/register')}
    />
  );
}