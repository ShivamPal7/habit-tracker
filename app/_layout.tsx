import { AuthProvider, useAuth } from "@/hooks/auth-context";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";
import { PaperProvider } from "react-native-paper";
import { GestureHandlerRootView } from "react-native-gesture-handler";

function RouterGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const { user, isLoadingUser } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const isAuthGroup = segments[0] === "auth" || segments[0] === "verify-otp";
    console.log("RouterGuard:", isAuthGroup, isMounted, segments, user, isLoadingUser);

    if (isMounted && !user && !isLoadingUser) {
      if (!isAuthGroup) {
        router.replace("/auth");
      }
    } else if (isMounted && user && isAuthGroup && !isLoadingUser) {
      console.log("User is authenticated, redirecting to home");
      router.replace("/");
    }
  }, [isMounted, router, segments, user, isLoadingUser]);

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <PaperProvider>
          <RouterGuard>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="auth" options={{ headerShown: false }} />
              <Stack.Screen name="verify-otp" options={{ headerShown: false }} />
            </Stack>
          </RouterGuard>
        </PaperProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
