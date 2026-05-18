import React from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import type { MenuItem } from "@/types";
import { formatPrice } from "@/utils/format";
import { TagPill } from "./TagPill";

type Props = {
  item: MenuItem;
  onPress: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
};

export function MenuItemCard({ item, onPress, onQuickAdd }: Props) {
  const hasOptions =
    (item.sizes?.length ?? 0) > 0 || (item.modifiers?.length ?? 0) > 0;
  return (
    <Pressable
      onPress={() => onPress(item)}
      className="bg-white rounded-bowl overflow-hidden mb-4 shadow-soft"
      style={{
        // RN doesn't render Tailwind's shadow-soft on native; supplement
        shadowColor: "#140E08",
        shadowOpacity: 0.08,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 8 },
        elevation: 3,
      }}
    >
      <View className="relative">
        <Image
          source={{ uri: item.imageUrl }}
          style={{ width: "100%", height: 180 }}
          contentFit="cover"
          transition={300}
        />
        {item.tags && item.tags.length > 0 && (
          <View className="absolute top-3 left-3 flex-row gap-1.5">
            {item.tags.slice(0, 2).map((tag) => (
              <TagPill key={tag} tag={tag} />
            ))}
          </View>
        )}
      </View>
      <View className="p-4 flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Text className="font-display text-lg text-ink-900" numberOfLines={1}>
            {item.name}
          </Text>
          <Text
            className="font-body text-sm text-ink-500 mt-1"
            numberOfLines={2}
          >
            {item.description}
          </Text>
          <Text className="font-sans text-forest-700 mt-2">
            {formatPrice(item.price)}
            {hasOptions ? (
              <Text className="text-ink-300"> · customizable</Text>
            ) : null}
          </Text>
        </View>
        <Pressable
          onPress={() => onQuickAdd(item)}
          hitSlop={10}
          className="w-11 h-11 rounded-full bg-forest-700 items-center justify-center active:bg-forest-800"
          accessibilityLabel={`Add ${item.name} to cart`}
        >
          <Feather name="plus" size={22} color="#FBF8F3" />
        </Pressable>
      </View>
    </Pressable>
  );
}
