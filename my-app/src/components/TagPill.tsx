import React from "react";
import { Text, View } from "react-native";
import type { Tag } from "@/types";

const STYLES: Record<Tag, { bg: string; text: string; label: string }> = {
  spicy: { bg: "bg-tomato-500/15", text: "text-tomato-600", label: "Spicy" },
  vegetarian: {
    bg: "bg-forest-500/15",
    text: "text-forest-700",
    label: "Veg",
  },
  vegan: { bg: "bg-forest-600/15", text: "text-forest-800", label: "Vegan" },
  "gluten-free": {
    bg: "bg-coffee-300/30",
    text: "text-coffee-700",
    label: "GF",
  },
  popular: {
    bg: "bg-amber-500/15",
    text: "text-amber-700",
    label: "Popular",
  },
  new: { bg: "bg-sky-500/15", text: "text-sky-700", label: "New" },
  "chef-pick": {
    bg: "bg-violet-500/15",
    text: "text-violet-700",
    label: "Chef's pick",
  },
};

export function TagPill({ tag }: { tag: Tag }) {
  const style = STYLES[tag];
  return (
    <View className={`px-2 py-0.5 rounded-full ${style.bg}`}>
      <Text className={`text-[11px] font-sans ${style.text}`}>
        {style.label}
      </Text>
    </View>
  );
}
