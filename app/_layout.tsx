import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";

function RouterGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const isAuthenticated = false; 
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !isAuthenticated) {
      router.replace('/auth');
    }
  }, [isMounted, isAuthenticated, router]);

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <RouterGuard>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="auth" options={{ headerShown: false }} />
      </Stack>
    </RouterGuard>
  );
}
