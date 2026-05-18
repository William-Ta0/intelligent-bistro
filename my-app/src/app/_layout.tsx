import "@/global.css";

import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Tabs } from "expo-router";
import { Feather } from "@expo/vector-icons";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { useColorScheme, View, Text, Platform } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { CartProvider, useCart } from "@/state/CartContext";
import { ChatProvider, useChat } from "@/state/ChatContext";
import { CartBadge } from "@/components/CartBadge";
import { ActionToast } from "@/components/ActionToast";

SplashScreen.preventAutoHideAsync().catch(() => {});

const BISTRO_LIGHT = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "#FBF8F3",
    card: "#FFFFFF",
    text: "#181410",
    border: "#EBE3D2",
    primary: "#1F3D2B",
    notification: "#D9434E",
  },
};

const BISTRO_DARK = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#181410",
    card: "#1F1A14",
    text: "#FBF8F3",
    border: "#2E2823",
    primary: "#6FAF85",
    notification: "#E45B66",
  },
};

function TabIcon({
  name,
  color,
  focused,
  badgeCount,
}: {
  name: keyof typeof Feather.glyphMap;
  color: string;
  focused: boolean;
  badgeCount?: number;
}) {
  return (
    <View style={{ width: 28, height: 28, alignItems: "center", justifyContent: "center" }}>
      <Feather name={name} size={focused ? 24 : 22} color={color} />
      {badgeCount && badgeCount > 0 ? <CartBadge count={badgeCount} /> : null}
    </View>
  );
}

function ToastHost() {
  const { toast, dismissToast } = useChat();
  return (
    <ActionToast
      visible={!!toast}
      title={toast?.title ?? ""}
      detail={toast?.detail}
      variant={toast?.variant ?? "info"}
      onDismiss={dismissToast}
    />
  );
}

function CartTabIcon({ color, focused }: { color: string; focused: boolean }) {
  const { itemCount } = useCart();
  return (
    <TabIcon
      name="shopping-bag"
      color={color}
      focused={focused}
      badgeCount={itemCount}
    />
  );
}

function AppShell() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const insets = useSafeAreaInsets();
  const baseTabHeight = Platform.select({ ios: 56, android: 60, web: 60 }) ?? 60;
  const baseBottomPad = Platform.select({ ios: 4, android: 10, web: 10 }) ?? 10;

  return (
    <ThemeProvider value={isDark ? BISTRO_DARK : BISTRO_LIGHT}>
      <View style={{ flex: 1, backgroundColor: isDark ? "#181410" : "#FBF8F3" }}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: isDark ? "#6FAF85" : "#1F3D2B",
            tabBarInactiveTintColor: isDark ? "#7A736B" : "#A29A91",
            tabBarStyle: {
              backgroundColor: isDark ? "#1F1A14" : "#FFFFFF",
              borderTopColor: isDark ? "#2E2823" : "#EBE3D2",
              height: baseTabHeight + insets.bottom,
              paddingTop: 8,
              paddingBottom: baseBottomPad + insets.bottom,
            },
            tabBarLabelStyle: {
              fontFamily: "Inter_600SemiBold",
              fontSize: 11,
              marginTop: 4,
              marginBottom: 2,
            },
            tabBarIconStyle: {
              marginTop: 2,
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: "Menu",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon name="book-open" color={color} focused={focused} />
              ),
            }}
          />
          <Tabs.Screen
            name="chat"
            options={{
              title: "Assistant",
              tabBarIcon: ({ color, focused }) => (
                <TabIcon name="message-circle" color={color} focused={focused} />
              ),
            }}
          />
          <Tabs.Screen
            name="cart"
            options={{
              title: "Cart",
              tabBarIcon: ({ color, focused }) => (
                <CartTabIcon color={color} focused={focused} />
              ),
            }}
          />
        </Tabs>
        <ToastHost />
      </View>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#FBF8F3",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "#1F3D2B", fontSize: 16 }}>Loading…</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <CartProvider>
        <ChatProvider>
          <AppShell />
        </ChatProvider>
      </CartProvider>
    </SafeAreaProvider>
  );
}
