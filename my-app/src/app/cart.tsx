import React from "react";
import {
  Alert,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCart } from "@/state/CartContext";
import { CartLineRow } from "@/components/CartLineRow";
import { formatPrice } from "@/utils/format";

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    lines,
    menu,
    itemCount,
    subtotal,
    tax,
    total,
    updateQuantity,
    removeLine,
    clearCart,
  } = useCart();

  if (lines.length === 0) {
    return (
      <View
        className="flex-1 bg-cream-50 px-6"
        style={{ paddingTop: insets.top + 12 }}
      >
        <Text className="font-body text-[11px] text-coffee-500 uppercase tracking-[3px]">
          Your cart
        </Text>
        <Text className="font-display text-[28px] text-ink-900 mt-1">
          Nothing here yet.
        </Text>
        <View className="flex-1 items-center justify-center">
          <View className="w-20 h-20 rounded-full bg-cream-100 items-center justify-center">
            <Feather name="shopping-bag" size={32} color="#7A5C40" />
          </View>
          <Text className="font-display text-[18px] text-ink-700 mt-4 text-center">
            A great meal is one tap{"\n"}— or one sentence — away.
          </Text>
          <Text className="font-body text-sm text-ink-500 mt-2 text-center">
            Tap an item on the menu, or ask the assistant to build your order.
          </Text>
          <View className="flex-row gap-2 mt-6">
            <Pressable
              onPress={() => router.push("/")}
              className="px-5 py-3 bg-forest-700 active:bg-forest-800 rounded-full"
            >
              <Text className="font-display text-cream-50">Browse menu</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push("/chat")}
              className="px-5 py-3 bg-cream-100 active:bg-cream-200 rounded-full"
            >
              <Text className="font-display text-forest-700">
                Ask the assistant
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }

  const handlePlaceOrder = () => {
    const msg = `Order placed — ${itemCount} item${
      itemCount === 1 ? "" : "s"
    } · ${formatPrice(total)}\n\nThanks! In a real kitchen, this would route to the line.`;
    if (Platform.OS === "web") {
      // window.alert isn't typed but exists
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const w = globalThis as any;
      w?.alert?.(msg);
    } else {
      Alert.alert("🥖 Order placed", msg, [{ text: "Nice", style: "default" }]);
    }
  };

  const handleClear = () => {
    if (Platform.OS === "web") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const w = globalThis as any;
      if (w?.confirm?.("Clear the entire cart?")) {
        clearCart();
      }
    } else {
      Alert.alert("Clear cart", "Are you sure?", [
        { text: "Cancel", style: "cancel" },
        { text: "Clear", style: "destructive", onPress: clearCart },
      ]);
    }
  };

  return (
    <View className="flex-1 bg-cream-50">
      <FlatList
        data={lines}
        keyExtractor={(line) => line.id}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 16,
          paddingBottom: 220,
        }}
        ListHeaderComponent={
          <View className="mb-3">
            <View className="flex-row items-end justify-between">
              <View>
                <Text className="font-body text-[11px] text-coffee-500 uppercase tracking-[3px]">
                  Your cart
                </Text>
                <Text className="font-display text-[28px] text-ink-900 mt-0.5">
                  {itemCount} item{itemCount === 1 ? "" : "s"}
                </Text>
              </View>
              <Pressable onPress={handleClear} hitSlop={8}>
                <Text className="font-sans text-sm text-tomato-600">
                  Clear cart
                </Text>
              </Pressable>
            </View>
          </View>
        }
        renderItem={({ item: line }) => {
          const menuItem = menu.find((m) => m.id === line.itemId);
          return (
            <CartLineRow
              line={line}
              menuItem={menuItem}
              onIncrement={() => updateQuantity(line.id, line.quantity + 1)}
              onDecrement={() => updateQuantity(line.id, line.quantity - 1)}
              onRemove={() => removeLine(line.id)}
            />
          );
        }}
      />

      <View
        className="absolute left-0 right-0 bg-white border-t border-cream-200"
        style={{
          bottom: 0,
          paddingTop: 14,
          paddingBottom: insets.bottom + 80,
          paddingHorizontal: 20,
          shadowColor: "#140E08",
          shadowOpacity: 0.06,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: -6 },
          elevation: 6,
        }}
      >
        <View className="gap-1 mb-3">
          <View className="flex-row justify-between">
            <Text className="font-body text-sm text-ink-500">Subtotal</Text>
            <Text className="font-sans text-sm text-ink-900">
              {formatPrice(subtotal)}
            </Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="font-body text-sm text-ink-500">Tax (8.5%)</Text>
            <Text className="font-sans text-sm text-ink-900">
              {formatPrice(tax)}
            </Text>
          </View>
          <View className="flex-row justify-between mt-1">
            <Text className="font-display text-base text-ink-900">Total</Text>
            <Text className="font-display text-base text-ink-900">
              {formatPrice(total)}
            </Text>
          </View>
        </View>
        <Pressable
          onPress={handlePlaceOrder}
          className="bg-forest-700 active:bg-forest-800 rounded-full py-4 items-center justify-center"
        >
          <Text className="font-display text-cream-50 text-base">
            Place order · {formatPrice(total)}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
