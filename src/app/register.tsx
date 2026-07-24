import React from 'react';
import RegisterScreen from '@/screens/RegisterScreen';
import { router } from 'expo-router';
import { View, Text, TouchableOpacity } from 'react-native';

export default function Register() {
  return (
     <RegisterScreen
      onLogin={() => router.push('/home')}
      onForgotPassword={() => router.push('/forgot-password')}
      onGooglePress={() => {}}
      onFacebookPress={() => {}}
      onRegisterPress={() => router.push('/register')}
    />
  );
}