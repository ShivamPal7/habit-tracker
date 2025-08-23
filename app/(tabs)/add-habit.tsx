import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState } from 'react';
import { Button, SegmentedButtons, TextInput, Text } from 'react-native-paper';
import { theme } from '@/utils/theme';
import { useAuth } from '@/hooks/auth-context';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'expo-router';

const FREQUENCY_OPTIONS = [
    { label: 'Daily', value: 'daily' },
    { label: 'Weekly', value: 'weekly' },
    { label: 'Monthly', value: 'monthly' },
];

const AddHabitScreen = () => {
    const [frequency, setFrequency] = useState('daily');
    const [habitName, setHabitName] = useState('');
    const [description, setDescription] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { user } = useAuth();
    const router = useRouter();

    const handleSubmit = async () => {
        if (!user) return;

        if (!habitName.trim()) {
            setError('Habit name is required.');
            return;
        }

        if (!description.trim()) {
            setError('Description is required.');
            return;
        }

        try {
            setIsLoading(true);
            const { error } = await supabase.from('habits').insert({
                user_id: user.id,
                title: habitName,
                description: description,
                frequency: frequency,
            });

            if (error) {
                console.error('Error:', error);
                setError(error.message);
            } else {
                setHabitName('');
                setDescription('');
                setFrequency('daily');

                router.back();
            }

        } catch (err) {
            console.error('Error adding habit:', err);
            setError('Failed to add habit. Please try again.');
        }
        finally {
            setIsLoading(false);
        };
    }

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

                {/* Error Message */}
                {error && (
                    <Text style={{ color: theme.colors.error, marginBottom: theme.spacing.md }}>
                        {error}
                    </Text>
                )}

                {/* Add Button */}
                <Button
                    mode="contained"
                    style={styles.button}
                    contentStyle={{ paddingVertical: theme.spacing.sm }}
                    buttonColor={theme.colors.primary}
                    textColor="#fff"
                    onPress={handleSubmit}
                    labelStyle={{ fontSize: theme.fontSize.md, fontWeight: "600" }}
                    loading={isLoading}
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
        marginTop: -80,
    },
    header: {
        fontSize: theme.fontSize.xl,
        fontWeight: "700",
        color: theme.colors.text,
        marginBottom: theme.spacing.lg,
        textAlign: "center",
    },
    input: {
        marginBottom: theme.spacing.sm,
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
        marginBottom: theme.spacing.sm,
        borderRadius: theme.radius.md,
    },
    button: {
        borderRadius: theme.radius.md,
        elevation: 2,
        marginTop: theme.spacing.lg,
    },
});

export default AddHabitScreen;
