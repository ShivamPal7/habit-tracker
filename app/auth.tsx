import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { Button, TextInput } from "react-native-paper";
import React, { useState } from "react";
import { theme } from "@/utils/theme";

const AuthScreen = () => {
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async () => {
    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    if(password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    

    setError(null);
  }

  const handleSwitchMode = () => {
    setIsSignUp((prev) => !prev);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>
          {isSignUp ? "Create Account" : "Welcome Back 👋"}
        </Text>
        <Text style={styles.subtitle}>
          {isSignUp
            ? "Sign up to start building better habits."
            : "Sign in to continue your journey."}
        </Text>

        <View style={styles.form}>
          <TextInput
            label="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="example@gmail.com"
            mode="outlined"
            style={styles.input}
            outlineColor={theme.colors.border}
            activeOutlineColor={theme.colors.primary}
            placeholderTextColor={theme.colors.textMuted}
            onChangeText={setEmail}
          />

          <TextInput
            label="Password"
            secureTextEntry
            autoCapitalize="none"
            placeholder="••••••••"
            mode="outlined"
            style={styles.input}
            outlineColor={theme.colors.border}
            activeOutlineColor={theme.colors.primary}
            placeholderTextColor={theme.colors.textMuted}
            onChangeText={setPassword}
          />

            {error && (
                <Text style={{ color: theme.colors.error }}>
                {error}
                </Text>
            )}

          <Button
            mode="contained"
            style={styles.primaryBtn}
            contentStyle={{ paddingVertical: 8 }}
            buttonColor={theme.colors.primary}
            textColor="#fff"
            onPress={handleAuth}
          >
            {isSignUp ? "Sign Up" : "Sign In"}
          </Button>

          <Text style={styles.switchText}>
            {isSignUp ? "Already have an account? " : "Don’t have an account? "}
            <Text
              style={styles.switchLink}
              onPress={handleSwitchMode}
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </Text>
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: theme.spacing.lg,
  },
  title: {
    fontSize: theme.fontSize["2xl"],
    fontWeight: "800",
    color: theme.colors.text,
    textAlign: "center",
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    textAlign: "center",
    marginBottom: theme.spacing.xl,
  },
  form: {
    gap: theme.spacing.md,
  },
  input: {
    backgroundColor: theme.colors.card,
  },
  primaryBtn: {
    marginTop: theme.spacing.md,
    borderRadius: theme.radius.md,
    elevation: 2,
  },
  switchText: {
    textAlign: "center",
    marginTop: theme.spacing.lg,
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
  },
  switchLink: {
    color: theme.colors.secondary,
    fontWeight: "600",
  },
});
