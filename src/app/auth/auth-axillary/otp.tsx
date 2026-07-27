import PrimaryButton from "@/components/common/buttons/PrimaryButton";
import { router, useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const OTP_LENGTH = 4;

export default function Otp() {
  const { email } = useLocalSearchParams<{ email?: string }>();
  const [clicked, setClicked] = useState(false);
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(""));
  const inputs = useRef<Array<TextInput | null>>([]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [newPasswordVisible, setNewPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const handleChange = (text: string, index: number) => {
    const next = [...digits];

    next[index] = text.slice(-1); // only keep the last typed character
    setDigits(next);

    if (text && index < OTP_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = digits.join("");
    setClicked(true);
    console.log("Verifying", code, "for", email);
  };

  if (clicked) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Reset Your Password</Text>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Enter new password</Text>
          <View
            style={[
              styles.inputWrapper,
              focusedField === "newPassword" && styles.inputWrapperFocused,
            ]}
          >
            <TextInput
              style={styles.input}
              placeholder="New password"
              placeholderTextColor="#b0b7c3"
              keyboardType="default"
              secureTextEntry={!newPasswordVisible}
              autoCapitalize="none"
              autoCorrect={false}
              value={newPassword}
              onChangeText={setNewPassword}
              onFocus={() => setFocusedField("newPassword")}
              onBlur={() => setFocusedField(null)}
            />
          </View>
        </View>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Confirm new password</Text>
          <View
            style={[
              styles.inputWrapper,
              focusedField === "confirmPassword" && styles.inputWrapperFocused,
            ]}
          >
            <TextInput
              style={styles.input}
              placeholder="Confirm new password"
              placeholderTextColor="#b0b7c3"
              keyboardType="default"
              secureTextEntry={!confirmPasswordVisible}
              autoCapitalize="none"
              autoCorrect={false}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              onFocus={() => setFocusedField("confirmPassword")}
              onBlur={() => setFocusedField(null)}
            />
          </View>
        </View>
        <PrimaryButton
          label="Set new password"
          onPress={() => {
            if (newPassword && confirmPassword) {
              console.log("New Password:", newPassword);
            }
          }}
          style={{ marginBottom: 10 }}
        />
        <PrimaryButton
          label="Back"
          variant="outline"
          onPress={() => setClicked(false)}
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Verify your email</Text>
      <Text style={styles.subtitle}>Enter the code sent to {email}</Text>

      <View style={styles.otpRow}>
        {digits.map((digit, i) => (
          <TextInput
            key={i}
            ref={(ref) => {
              inputs.current[i] = ref;
            }}
            style={styles.otpBox}
            value={digit}
            onChangeText={(text) => handleChange(text, i)}
            keyboardType="number-pad"
            maxLength={1}
            textAlign="center"
          />
        ))}
      </View>

      <PrimaryButton
        label="Verify"
        onPress={handleVerify}
        style={{ marginBottom: 10 }}
      />
      <PrimaryButton
        label="back"
        variant="outline"
        onPress={() => router.back()}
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
    marginBottom: 20,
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
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f4f6fb",
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#e8ecf4",
    paddingHorizontal: 14,
    height: 52,
  },
  inputWrapperFocused: {
    borderColor: "#4a72ff",
    backgroundColor: "#f0f3ff",
  },
  inputIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: "InstrumentSans_400Regular",
    color: "#1a1a2e",
  },
});
