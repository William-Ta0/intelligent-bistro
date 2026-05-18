import React, { useMemo, useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  RefreshControl,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useCart } from "@/state/CartContext";
import { MenuItemCard } from "@/components/MenuItemCard";
import { CategoryTabs } from "@/components/CategoryTabs";
import { ItemDetailsSheet } from "@/components/ItemDetailsSheet";
import { formatPrice } from "@/utils/format";
import type { MenuItem } from "@/types";

function hapticPing() {
  if (Platform.OS === "web") return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

export default function MenuScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    menu,
    state: { menuStatus, menuError },
    refreshMenu,
    itemCount,
    subtotal,
    addItem,
  } = useCart();

  const [category, setCategory] = useState<MenuItem["category"] | "all">("all");
  const [sheetItem, setSheetItem] = useState<MenuItem | null>(null);
  const [sheetVisible, setSheetVisible] = useState(false);

  const filteredItems = useMemo(() => {
    if (category === "all") return menu;
    return menu.filter((m) => m.category === category);
  }, [menu, category]);

  const handleQuickAdd = (item: MenuItem) => {
    hapticPing();
    addItem({
      itemId: item.id,
      quantity: 1,
      sizeId: item.sizes?.[0]?.id,
    });
  };

  const handleOpen = (item: MenuItem) => {
    setSheetItem(item);
    setSheetVisible(true);
  };

  const handleConfirm = (payload: {
    itemId: string;
    quantity: number;
    sizeId?: string;
    modifierIds?: string[];
    notes?: string;
  }) => {
    hapticPing();
    addItem(payload);
    setSheetVisible(false);
  };

  return (
    <View className="flex-1 bg-cream-50">
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 16,
          paddingBottom: itemCount > 0 ? 120 : 32,
        }}
        ListHeaderComponent={
          <View className="mb-3">
            <Text className="font-body text-sm text-coffee-500 uppercase tracking-[3px]">
              The Intelligent Bistro
            </Text>
            <Text className="font-display text-[34px] text-ink-900 leading-[40px] mt-1">
              Order what you love,{"\n"}or just tell us your craving.
            </Text>
            <Pressable
              onPress={() => router.push("/chat")}
              className="mt-4 self-start flex-row items-center gap-2 px-4 py-2.5 bg-forest-700 active:bg-forest-800 rounded-full"
            >
              <Feather name="message-circle" size={16} color="#FBF8F3" />
              <Text className="font-display text-cream-50 text-[14px]">
                Chat with the kitchen
              </Text>
            </Pressable>

            {menuStatus === "error" && (
              <View className="mt-4 px-4 py-3 rounded-2xl bg-tomato-500/10 border border-tomato-500/30 flex-row items-start gap-2">
                <Feather name="wifi-off" size={16} color="#B83440" />
                <View className="flex-1">
                  <Text className="font-display text-sm text-tomato-700">
                    Showing the offline menu.
                  </Text>
                  <Text className="font-body text-xs text-tomato-600 mt-0.5">
                    Couldn't reach the kitchen ({menuError}). Pull to retry.
                  </Text>
                </View>
              </View>
            )}

            <View className="-mx-4 mt-5">
              <CategoryTabs active={category} onChange={setCategory} />
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <MenuItemCard
            item={item}
            onPress={handleOpen}
            onQuickAdd={handleQuickAdd}
          />
        )}
        refreshControl={
          <RefreshControl
            refreshing={menuStatus === "loading"}
            onRefresh={refreshMenu}
            tintColor="#1F3D2B"
          />
        }
      />

      {itemCount > 0 && (
        <View
          className="absolute left-4 right-4"
          style={{ bottom: 12 }}
          pointerEvents="box-none"
        >
          <Pressable
            onPress={() => router.push("/cart")}
            className="flex-row items-center justify-between px-5 py-3.5 bg-forest-700 active:bg-forest-800 rounded-full"
            style={{
              shadowColor: "#000",
              shadowOpacity: 0.18,
              shadowRadius: 14,
              shadowOffset: { width: 0, height: 6 },
              elevation: 6,
            }}
          >
            <View className="flex-row items-center gap-3">
              <View className="w-7 h-7 bg-cream-50/15 rounded-full items-center justify-center">
                <Text className="font-display text-cream-50 text-sm">
                  {itemCount}
                </Text>
              </View>
              <Text className="font-display text-cream-50 text-base">
                View cart
              </Text>
            </View>
            <Text className="font-display text-cream-50 text-base">
              {formatPrice(subtotal)}
            </Text>
          </Pressable>
        </View>
      )}

      <ItemDetailsSheet
        item={sheetItem}
        visible={sheetVisible}
        onClose={() => setSheetVisible(false)}
        onConfirm={handleConfirm}
      />
    </View>
  );
}
