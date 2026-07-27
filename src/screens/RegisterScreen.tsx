import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import PrimaryButton from "../components/common/buttons/PrimaryButton";

interface Props {
  onLogin?: () => void;
  onCreateAccount?: () => void;
}

const RegisterScreen: React.FC<Props> = ({ onLogin, onCreateAccount }) => {
  const [fields, setFields] = useState({
    email: "",
    password: "",
    fullname: "",
    confirmPassword: "",
  });

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleRegister = () => {
    // TODO: call your actual sign-up API here first,
    // then navigate once it succeeds
    router.push({ pathname: "/otp", params: { email: fields.email } });
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Gradient header */}
        <LinearGradient
          colors={["#1e3fd0", "#4a72ff"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientHeader}
        >
          <View style={styles.logoCircle}>
            <Text style={styles.logoLetter}>M</Text>
          </View>
          <Text style={styles.appName}>Macrozone</Text>
          <Text style={styles.tagline}>Create your account</Text>
        </LinearGradient>

        {/* White card */}
        <View style={styles.card}>
          {/* Email */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Fullname</Text>
            <View
              style={[
                styles.inputWrapper,
                focusedField === "fullname" && styles.inputWrapperFocused,
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="james baxter"
                placeholderTextColor="#b0b7c3"
                autoCapitalize="none"
                autoCorrect={false}
                value={fields.fullname}
                onChangeText={(text) =>
                  setFields({ ...fields, fullname: text })
                }
                onFocus={() => setFocusedField("fullname")}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email</Text>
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
                value={fields.email}
                onChangeText={(text) => setFields({ ...fields, email: text })}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Password</Text>
            </View>
            <View
              style={[
                styles.inputWrapper,
                focusedField === "password" && styles.inputWrapperFocused,
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#b0b7c3"
                secureTextEntry={!passwordVisible}
                value={fields.password}
                onChangeText={(text) =>
                  setFields({ ...fields, password: text })
                }
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField(null)}
              />
              <TouchableOpacity
                onPress={() => setPasswordVisible((v) => !v)}
                style={styles.eyeBtn}
              >
                <Text style={styles.eyeIcon}>
                  {passwordVisible ? "🙈" : "👁️"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Confirm Password</Text>
            </View>
            <View
              style={[
                styles.inputWrapper,
                focusedField === "confirmPassword" &&
                  styles.inputWrapperFocused,
              ]}
            >
              <TextInput
                style={styles.input}
                placeholder="Confirm your password"
                placeholderTextColor="#b0b7c3"
                secureTextEntry={!confirmPasswordVisible}
                value={fields.confirmPassword}
                onChangeText={(text) =>
                  setFields({ ...fields, confirmPassword: text })
                }
                onFocus={() => setFocusedField("confirmPassword")}
                onBlur={() => setFocusedField(null)}
              />
              <TouchableOpacity
                onPress={() => setConfirmPasswordVisible((v) => !v)}
                style={styles.eyeBtn}
              >
                <Text style={styles.eyeIcon}>
                  {confirmPasswordVisible ? "🙈" : "👁️"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign in button */}
          <PrimaryButton
            label="Register"
            onPress={() => handleRegister?.()}
            style={styles.loginBtn}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  // Gradient hero header
  gradientHeader: {
    alignItems: "center",
    paddingTop: 64,
    paddingBottom: 48,
  },
  logoCircle: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.18)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.35)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  logoLetter: {
    fontSize: 40,
    fontFamily: "InstrumentSans_700Bold",
    color: "#fff",
    lineHeight: 46,
  },
  appName: {
    fontSize: 28,
    fontFamily: "InstrumentSans_700Bold",
    color: "#fff",
    letterSpacing: 0.4,
  },
  tagline: {
    fontSize: 14,
    fontFamily: "InstrumentSans_400Regular",
    color: "rgba(255,255,255,0.75)",
    marginTop: 6,
  },
  // Form card
  card: {
    marginTop: -28,
    backgroundColor: "#fff",
    borderRadius: 28,
    padding: 28,
  },
  welcomeTitle: {
    fontSize: 22,
    fontFamily: "InstrumentSans_700Bold",
    color: "#1a1a2e",
    marginBottom: 4,
  },
  welcomeSub: {
    fontSize: 14,
    fontFamily: "InstrumentSans_400Regular",
    color: "#8a93a8",
    marginBottom: 28,
  },
  // Fields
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
  forgotText: {
    fontSize: 13,
    fontFamily: "InstrumentSans_500Medium",
    textAlign: "center",
    color: "#4a72ff",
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
  eyeBtn: {
    padding: 4,
  },
  eyeIcon: {
    fontSize: 16,
  },
  loginBtn: {
    marginTop: 8,
    marginBottom: 20,
  },
  // Divider
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e8ecf4",
  },
  dividerText: {
    fontSize: 13,
    fontFamily: "InstrumentSans_400Regular",
    color: "#b0b7c3",
    marginHorizontal: 12,
  },
  // Bottom register row
  registerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  registerText: {
    fontSize: 14,
    fontFamily: "InstrumentSans_400Regular",
    color: "#8a93a8",
  },
  registerLink: {
    fontSize: 14,
    fontFamily: "InstrumentSans_600SemiBold",
    color: "#4a72ff",
  },
  // Footer
  footerText: {
    textAlign: "center",
    fontSize: 12,
    fontFamily: "InstrumentSans_400Regular",
    color: "#b0b7c3",
    marginTop: 24,
    paddingHorizontal: 32,
    lineHeight: 18,
  },
  footerLink: {
    color: "#4a72ff",
    fontFamily: "InstrumentSans_500Medium",
  },
});

export default RegisterScreen;
