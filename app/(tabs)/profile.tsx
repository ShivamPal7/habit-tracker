import { useAuth } from '@/hooks/auth-context'
import { theme } from '@/utils/theme'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

const Profile = () => {
    const { user, signOut } = useAuth()

    const getInitials = (email) => {
        return email?.substring(0, 2).toUpperCase() || 'U'
    }

    const getName = (email) => {
        return email?.split('@')[0].replace(/[._]/g, ' ').toLowerCase()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ') || 'User'
    }

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                { 
                    text: "Cancel", 
                    style: "cancel"
                },
                { 
                    text: "Logout", 
                    style: "destructive", 
                    onPress: signOut 
                }
            ],
            {
                cancelable: true,
                userInterfaceStyle: 'light'
            }
        )
    }

    if (!user) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <ScrollView style={styles.content}>
                {/* Profile Avatar & Basic Info */}
                <View style={styles.avatarSection}>
                    <View style={styles.avatarContainer}>
                        <Text style={styles.avatarText}>{getInitials(user.email)}</Text>
                    </View>
                    <Text style={styles.name}>{getName(user.email)}</Text>
                    <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedText}>✓ Verified Account</Text>
                    </View>
                </View>

                {/* Profile Details Card */}
                <View style={styles.profileCard}>
                    <View style={styles.profileItem}>
                        <View style={styles.iconWrapper}>
                            <Text style={styles.icon}>👤</Text>
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemLabel}>Name</Text>
                            <Text style={styles.itemValue}>{getName(user.email)}</Text>
                        </View>
                    </View>
                    
                    <View style={styles.divider} />
                    
                    <View style={styles.profileItem}>
                        <View style={styles.iconWrapper}>
                            <Text style={styles.icon}>✉️</Text>
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemLabel}>Email</Text>
                            <Text style={styles.itemValue}>{user.email}</Text>
                        </View>
                    </View>
                    
                    <View style={styles.divider} />
                    
                    {/* <View style={styles.profileItem}>
                        <View style={styles.iconWrapper}>
                            <Text style={styles.icon}>🛡️</Text>
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemLabel}>Profile</Text>
                            <Text style={styles.itemValue}>Premium Member</Text>
                        </View>
                    </View> */}
                    
                    <View style={styles.divider} />
                    
                    {/* Logout Button inside the card */}
                    <TouchableOpacity 
                        style={styles.logoutItem} 
                        onPress={handleLogout}
                        activeOpacity={0.7}
                    >
                        <View style={styles.iconWrapper}>
                            <Ionicons name="log-out-outline" size={24} color={theme.colors.error} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.logoutLabel}>Logout</Text>
                            <Text style={styles.logoutSubtext}>Sign out of your account</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
    },
    loadingText: {
        fontSize: theme.fontSize.md,
        color: theme.colors.textMuted,
    },
    content: {
        flex: 1,
        paddingHorizontal: theme.spacing.md,
        paddingTop: theme.spacing.md,
    },
    avatarSection: {
        alignItems: 'center',
        paddingVertical: theme.spacing.md,
        marginBottom: theme.spacing.lg,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: theme.radius.full,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing.lg,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    avatarText: {
        fontSize: theme.fontSize["2xl"],
        fontWeight: 'bold',
        color: 'white',
    },
    name: {
        fontSize: theme.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    verifiedBadge: {
        backgroundColor: theme.colors.success + '20',
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.radius.full,
        borderWidth: 1,
        borderColor: theme.colors.success + '30',
    },
    verifiedText: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.success,
        fontWeight: '600',
    },
    profileCard: {
        backgroundColor: theme.colors.card,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    profileItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.lg,
    },
    logoutItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.lg,
        backgroundColor: theme.colors.error + '08',
    },
    iconWrapper: {
        width: 48,
        height: 48,
        borderRadius: theme.radius.md,
        backgroundColor: theme.colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.md,
    },
    icon: {
        fontSize: theme.fontSize.lg,
    },
    itemContent: {
        flex: 1,
    },
    itemLabel: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.textMuted,
        marginBottom: theme.spacing.xs / 2,
        fontWeight: '500',
    },
    itemValue: {
        fontSize: theme.fontSize.md,
        color: theme.colors.text,
        fontWeight: '600',
    },
    logoutLabel: {
        fontSize: theme.fontSize.md,
        color: theme.colors.error,
        fontWeight: '600',
        marginBottom: theme.spacing.xs / 2,
    },
    logoutSubtext: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.textMuted,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
        marginHorizontal: theme.spacing.lg,
    },
})

export default Profile