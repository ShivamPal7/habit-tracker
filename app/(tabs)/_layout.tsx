import { Tabs, useRouter } from "expo-router";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "../../utils/theme";
import { LayoutStyle as styles } from "@/styles/layout.style";

const FloatingAddButton = () => {
  const router = useRouter();

  const handlePress = () => {
    router.push('/add-habit');
  };

  return (
    <TouchableOpacity
      style={styles.floatingButtonContainer}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <View style={styles.floatingButton}>
        <View style={styles.floatingButtonShadow}>
          <View style={styles.floatingButtonInner}>
            <View style={styles.floatingButtonGradient}>
              <Ionicons name="add" size={24} color="#FFFFFF" />
            </View>
          </View>
        </View>
      </View>
      <Text style={styles.floatingButtonLabel}>Add</Text>
    </TouchableOpacity>
  );
};

export default function TabsLayout() {
  const router = useRouter();

  const handleProfilePress = () => {
    router.push('/profile');
  };

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarStyle: styles.tabBar,
          tabBarBackground: () => (
            <BlurView intensity={80} style={StyleSheet.absoluteFillObject} />
          ),
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textMuted,
          tabBarLabelStyle: styles.tabLabel,
          tabBarItemStyle: styles.tabItem,
          tabBarShowLabel: true,
          headerStyle: styles.header,
          headerTintColor: theme.colors.text,
          headerTitleStyle: styles.headerTitle,
          headerBackground: () => (
            <BlurView intensity={80} style={StyleSheet.absoluteFillObject} />
          ),
          headerShadowVisible: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Today's Habits",
            tabBarLabel: "Today",
            tabBarIcon: ({ focused, color, size }) => (
              <View style={[styles.iconContainer, focused && styles.iconContainerFocused]}>
                <Ionicons
                  name={focused ? "today" : "today-outline"}
                  size={20}
                  color={color}
                />
              </View>
            ),
            headerRight: () => (
              <TouchableOpacity style={styles.headerButton} onPress={handleProfilePress}>
                <Ionicons name="person-circle-outline" size={32} color={theme.colors.text} />
              </TouchableOpacity>
            ),
          }}
        />

        <Tabs.Screen
          name="add-habit"
          options={{
            title: "Add New Habit",
            tabBarLabel: "", // Hidden label for middle tab
            tabBarIcon: () => null, // Hidden icon, replaced by floating button
            tabBarButton: () => null, // Disable default tab button
            headerRight: () => (
              <TouchableOpacity style={styles.headerButton} onPress={handleProfilePress}>
                <Ionicons name="person-circle-outline" size={32} color={theme.colors.text} />
              </TouchableOpacity>
            ),
          }}
        />

        <Tabs.Screen
          name="streaks"
          options={{
            title: "Your Streaks",
            tabBarLabel: "Streaks",
            tabBarIcon: ({ focused, color, size }) => (
              <View style={[styles.iconContainer, focused && styles.iconContainerFocused]}>
                <Ionicons
                  name={focused ? "flame" : "flame-outline"}
                  size={20}
                  color={color}
                />
              </View>
            ),
            headerRight: () => (
              <TouchableOpacity style={styles.headerButton} onPress={handleProfilePress}>
                <Ionicons name="person-circle-outline" size={32} color={theme.colors.text} />
              </TouchableOpacity>
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            href: null,
            headerLeft: () => (
              <View style={styles.headerLeftContainer}>
                <TouchableOpacity style={styles.profileHeaderIcon} onPress={() => router.back()}>
                  <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.profileHeaderText}>Profile</Text>
              </View>
            ),
            headerRight: () => (
              <TouchableOpacity style={styles.profileHeaderButton}>
                <Ionicons name="create-outline" size={28} color={theme.colors.text} />
              </TouchableOpacity>
            ),
            headerTitle: "",
            
          }}
        />
      </Tabs>

      {/* Floating Add Button */}
      <FloatingAddButton />
    </>
  );
}
