import React from "react";
import { Text, View } from "react-native";

export function CartBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <View
      className="absolute -top-1.5 -right-2 bg-tomato-500 rounded-full min-w-[18px] h-[18px] px-1 items-center justify-center"
      style={{
        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
      }}
    >
      <Text className="text-cream-50 text-[10px] font-display">
        {count > 99 ? "99+" : count}
      </Text>
    </View>
  );
}
