import React from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import type { CartLine, MenuItem } from "@/types";
import { formatPrice } from "@/utils/format";
import { QuantityStepper } from "./QuantityStepper";

type Props = {
  line: CartLine;
  menuItem?: MenuItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
};

function describeOptions(line: CartLine, menuItem?: MenuItem): string {
  const parts: string[] = [];
  if (line.sizeId && menuItem?.sizes) {
    const size = menuItem.sizes.find((s) => s.id === line.sizeId);
    if (size) parts.push(size.label);
  }
  if (line.modifierIds && menuItem?.modifiers) {
    for (const modId of line.modifierIds) {
      const mod = menuItem.modifiers.find((m) => m.id === modId);
      if (mod) parts.push(mod.label);
    }
  }
  return parts.join(" · ");
}

export function CartLineRow({
  line,
  menuItem,
  onIncrement,
  onDecrement,
  onRemove,
}: Props) {
  const opts = describeOptions(line, menuItem);
  const lineTotal = line.quantity * line.unitPrice;

  return (
    <View
      className="bg-white rounded-bowl p-3 mb-3 flex-row gap-3"
      style={{
        shadowColor: "#140E08",
        shadowOpacity: 0.05,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
      }}
    >
      {menuItem?.imageUrl ? (
        <Image
          source={{ uri: menuItem.imageUrl }}
          style={{ width: 64, height: 64, borderRadius: 16 }}
          contentFit="cover"
          transition={200}
        />
      ) : (
        <View className="w-16 h-16 rounded-2xl bg-cream-100 items-center justify-center">
          <Feather name="image" size={20} color="#A29A91" />
        </View>
      )}
      <View className="flex-1">
        <View className="flex-row items-start justify-between gap-2">
          <Text
            className="font-display text-base text-ink-900 flex-1"
            numberOfLines={2}
          >
            {line.name}
          </Text>
          <Pressable
            onPress={onRemove}
            hitSlop={8}
            accessibilityLabel="Remove from cart"
          >
            <Feather name="x" size={18} color="#A29A91" />
          </Pressable>
        </View>
        {opts.length > 0 && (
          <Text
            className="font-body text-xs text-ink-500 mt-0.5"
            numberOfLines={2}
          >
            {opts}
          </Text>
        )}
        {line.notes && (
          <Text className="font-body italic text-xs text-coffee-500 mt-0.5">
            “{line.notes}”
          </Text>
        )}
        <View className="flex-row items-center justify-between mt-2">
          <QuantityStepper
            value={line.quantity}
            onDecrement={onDecrement}
            onIncrement={onIncrement}
            size="sm"
          />
          <Text className="font-sans text-forest-700">
            {formatPrice(lineTotal)}
          </Text>
        </View>
      </View>
    </View>
  );
}
