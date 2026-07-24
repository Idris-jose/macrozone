import PrimaryButton from "@/components/PrimaryButton";
import { useLocalSearchParams } from "expo-router";
import { router } from "expo-router";
import  { useState } from "react";
import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const OTP_LENGTH = 4;

export default function forgotpassword() {
    const [email, setEmail] = useState('');

   const [focusedField, setFocusedField] = useState<string | null>(null);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Forgot your password?</Text>
      <Text style={styles.subtitle}>
        Enter the email registered to your account.
      </Text>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Email/Username</Text>
        <View
          style={[
            styles.inputWrapper,
            focusedField === "email" && styles.inputWrapperFocused,
          ]}
        >
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor="#b0b7c3"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
          />
        </View>
      </View>

      <PrimaryButton
        label="Send new password"
        onPress={() => {
          if (email) {
            router.push({ pathname: '/otp', params: { email } });
          } else {
            router.push('/otp');
          }
        }}
        style={{ marginBottom: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 100,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    fontFamily: "InstrumentSans_400Regular",
    color: "#1a1a2e",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: "InstrumentSans_400Regular",
    color: "#8a8a92",
    marginBottom: 32,
  },
  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 32,
  },
  otpBox: {
    width: 56,
    height: 56,
    fontFamily: "InstrumentSans_400Regular",
    borderRadius: 12,
    backgroundColor: "#f0f0f3",
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a2e",
    textAlign: "center",
    textAlignVertical: "center",
  },
  fieldGroup: {
    marginBottom: 18,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 13,
    fontFamily: "InstrumentSans_600SemiBold",
    color: "#3d4460",
    marginBottom: 8,
  },
   inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f6fb',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#e8ecf4',
    paddingHorizontal: 14,
    height: 52,
  },
  inputWrapperFocused: {
    borderColor: '#4a72ff',
    backgroundColor: '#f0f3ff',
  },
  inputIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'InstrumentSans_400Regular',
    color: '#1a1a2e',
  },
});
