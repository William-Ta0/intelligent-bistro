import React from "react";
import { Pressable, ScrollView, Text } from "react-native";
import { CATEGORY_LABELS, CATEGORY_ORDER } from "@/data/menu";
import type { MenuItem } from "@/types";

type Props = {
  active: MenuItem["category"] | "all";
  onChange: (next: MenuItem["category"] | "all") => void;
};

const ALL_TABS: (MenuItem["category"] | "all")[] = ["all", ...CATEGORY_ORDER];

export function CategoryTabs({ active, onChange }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
      className="py-2"
    >
      {ALL_TABS.map((tab) => {
        const label = tab === "all" ? "All" : CATEGORY_LABELS[tab];
        const isActive = tab === active;
        return (
          <Pressable
            key={tab}
            onPress={() => onChange(tab)}
            className={`px-4 py-2 rounded-full ${
              isActive
                ? "bg-forest-700"
                : "bg-cream-100 active:bg-cream-200"
            }`}
          >
            <Text
              className={`font-sans text-sm ${
                isActive ? "text-cream-50" : "text-forest-700"
              }`}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
