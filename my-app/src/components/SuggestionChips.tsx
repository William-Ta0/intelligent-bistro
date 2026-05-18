import React from "react";
import { Pressable, ScrollView, Text } from "react-native";

type Props = {
  suggestions: string[];
  onPick: (text: string) => void;
  disabled?: boolean;
};

export function SuggestionChips({ suggestions, onPick, disabled }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
    >
      {suggestions.map((s) => (
        <Pressable
          key={s}
          onPress={() => onPick(s)}
          disabled={disabled}
          className={`px-3.5 py-2 rounded-full bg-white border border-cream-200 ${
            disabled ? "opacity-40" : "active:bg-cream-100"
          }`}
          style={{
            shadowColor: "#140E08",
            shadowOpacity: 0.04,
            shadowRadius: 6,
            shadowOffset: { width: 0, height: 2 },
            elevation: 1,
          }}
        >
          <Text className="font-sans text-sm text-forest-700">{s}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
