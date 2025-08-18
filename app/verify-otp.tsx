import {
    View,
    Text,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    TextInput as RNTextInput,
} from "react-native";
import { Button } from "react-native-paper";
import React, { useState, useRef, useEffect } from "react";
import { theme } from "@/utils/theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@/hooks/auth-context";
import { useLocalSearchParams, useRouter } from "expo-router";

const VerifyOtpScreen = () => {
    const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const [timer, setTimer] = useState<number>(30); // countdown seconds

    const inputsRef = useRef<RNTextInput[]>([]);
    const { verifyEmail, resendOtp } = useAuth();
    const router = useRouter();

    const { email } = useLocalSearchParams<{ email: string }>();

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);

    const handleChange = (value: string, index: number) => {
        if (/^\d$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            if (index < 5) {
                inputsRef.current[index + 1]?.focus();
            }
        } else if (value === "") {
            const newOtp = [...otp];
            newOtp[index] = "";
            setOtp(newOtp);
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === "Backspace" && otp[index] === "" && index > 0) {
            inputsRef.current[index - 1]?.focus();
        }
    };

    const handleVerify = async () => {
        const code = otp.join("");
        if (code.length < 6) {
            setError("Enter all 6 digits.");
            return;
        }

        setError(null);
        setLoading(true);

        const verifyError = await verifyEmail(email, code);

        setLoading(false);

        if (verifyError) {
            setError(verifyError);
        } else {
            router.push("/");
        }
    };

    const handleResend = async () => {
        const resendError = await resendOtp(email);
        if (resendError) {
            setError(resendError);
        }
        setTimer(30);
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <View style={styles.inner}>
                    <Text style={styles.title}>Verify Your Email</Text>
                    <Text style={styles.subtitle}>
                        Enter the 6-digit code sent to your email.
                    </Text>

                    <View style={styles.otpRow}>
                        {otp.map((digit, index) => (
                            <RNTextInput
                                key={index}
                                ref={(ref) => {
                                    inputsRef.current[index] = ref!;
                                }}
                                style={styles.otpInput}
                                keyboardType="number-pad"
                                maxLength={1}
                                value={digit}
                                onChangeText={(value) => handleChange(value, index)}
                                onKeyPress={(e) => handleKeyPress(e, index)}
                                autoFocus={index === 0}
                            />
                        ))}
                    </View>

                    {error && (
                        <Text style={{ color: theme.colors.error, textAlign: "center" }}>
                            {error}
                        </Text>
                    )}

                    <Button
                        mode="contained"
                        style={styles.primaryBtn}
                        contentStyle={{ paddingVertical: 8 }}
                        buttonColor={theme.colors.primary}
                        textColor="#fff"
                        loading={loading}
                        onPress={handleVerify}
                    >
                        Verify
                    </Button>

                    <Text style={styles.switchText}>
                        Didn’t get the code?{" "}
                        {timer > 0 ? (
                            <Text style={{ color: theme.colors.textMuted }}>
                                Resend in {timer}s
                            </Text>
                        ) : (
                            <Text style={styles.switchLink} onPress={handleResend}>
                                Resend
                            </Text>
                        )}
                    </Text>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

export default VerifyOtpScreen;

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
    otpRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: theme.spacing.lg,
    },
    otpInput: {
        width: 50,
        height: 60,
        borderWidth: 1,
        borderRadius: theme.radius.md,
        textAlign: "center",
        fontSize: theme.fontSize.xl,
        color: theme.colors.text,
        backgroundColor: theme.colors.card,
        borderColor: theme.colors.border,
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
