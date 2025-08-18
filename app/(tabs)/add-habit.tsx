import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState } from 'react';
import { Button, SegmentedButtons, TextInput, Text } from 'react-native-paper';
import { theme } from '@/utils/theme';
import { useAuth } from '@/hooks/auth-context';

const FREQUENCY_OPTIONS = [
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' },
];

const AddHabitScreen = () => {
    const [frequency, setFrequency] = useState('daily');
    const [habitName, setHabitName] = useState('');
    const [description, setDescription] = useState('');

    const { user } = useAuth();

    const handleSubmit = () => {
        if (!user) return;

        
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >

            <View style={styles.inner}>
                {/* Habit Name */}
                <TextInput
                    label="Habit Name"
                    mode="outlined"
                    value={habitName}
                    onChangeText={setHabitName}
                    outlineColor={theme.colors.border}
                    activeOutlineColor={theme.colors.primary}
                    style={styles.input}
                    theme={{ roundness: theme.radius.md }}
                />

                {/* Description */}
                <TextInput
                    label="Description"
                    mode="outlined"
                    value={description}
                    onChangeText={setDescription}
                    outlineColor={theme.colors.border}
                    activeOutlineColor={theme.colors.primary}
                    multiline
                    numberOfLines={4}
                    style={styles.input}
                    theme={{ roundness: theme.radius.md }}
                />

                {/* Frequency */}
                {/* <Text style={styles.label}>Frequency</Text> */}
                <SegmentedButtons
                    value={frequency}
                    onValueChange={setFrequency}
                    buttons={FREQUENCY_OPTIONS.map(option => ({
                        label: option.label,
                        value: option.value,
                        style: {
                            backgroundColor:
                                frequency === option.value
                                    ? theme.colors.primary
                                    : theme.colors.card,
                            borderColor: theme.colors.border,
                            paddingVertical: theme.spacing.xs,
                        },
                        labelStyle: {
                            color:
                                frequency === option.value
                                    ? "#fff"
                                    : theme.colors.textMuted,
                            fontWeight: "600",
                        }
                    }))}
                    style={styles.frequencyButton}
                />

                {/* Add Button */}
                <Button
                    mode="contained"
                    style={styles.button}
                    contentStyle={{ paddingVertical: theme.spacing.sm }}
                    buttonColor={theme.colors.primary}
                    textColor="#fff"
                    onPress={handleSubmit}
                    labelStyle={{ fontSize: theme.fontSize.md, fontWeight: "600" }}
                >
                    Add Habit
                </Button>
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.lg,
        justifyContent: "center",
    },
    inner: {
        marginTop: -60,
    },
    header: {
        fontSize: theme.fontSize.xl,
        fontWeight: "700",
        color: theme.colors.text,
        marginBottom: theme.spacing.lg,
        textAlign: "center",
    },
    input: {
        marginBottom: theme.spacing.md,
        backgroundColor: theme.colors.card,
    },
    label: {
        fontSize: theme.fontSize.md,
        fontWeight: "600",
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
        marginTop: theme.spacing.sm,
    },
    frequencyButton: {
        marginTop: theme.spacing.sm,
        marginBottom: theme.spacing.lg,
        borderRadius: theme.radius.md,
    },
    button: {
        borderRadius: theme.radius.md,
        elevation: 2,
        marginTop: theme.spacing.md,
    },
});

export default AddHabitScreen;
