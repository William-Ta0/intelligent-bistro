import React from "react";
import { Pressable, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";

type Props = {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  minValue?: number;
  maxValue?: number;
  size?: "sm" | "md";
};

export function QuantityStepper({
  value,
  onDecrement,
  onIncrement,
  minValue = 0,
  maxValue = 20,
  size = "md",
}: Props) {
  const isSmall = size === "sm";
  const decDisabled = value <= minValue;
  const incDisabled = value >= maxValue;

  return (
    <View
      className={`flex-row items-center bg-cream-100 rounded-full ${
        isSmall ? "px-1 py-0.5" : "px-1.5 py-1"
      }`}
    >
      <Pressable
        onPress={onDecrement}
        disabled={decDisabled}
        hitSlop={8}
        className={`${
          isSmall ? "w-6 h-6" : "w-8 h-8"
        } items-center justify-center rounded-full ${
          decDisabled ? "opacity-40" : "active:bg-cream-200"
        }`}
        accessibilityLabel="Decrease quantity"
      >
        <Feather
          name="minus"
          size={isSmall ? 14 : 16}
          color="#1F3D2B"
        />
      </Pressable>
      <Text
        className={`font-display text-forest-700 ${
          isSmall ? "text-sm w-6" : "text-base w-8"
        } text-center`}
      >
        {value}
      </Text>
      <Pressable
        onPress={onIncrement}
        disabled={incDisabled}
        hitSlop={8}
        className={`${
          isSmall ? "w-6 h-6" : "w-8 h-8"
        } items-center justify-center rounded-full ${
          incDisabled ? "opacity-40" : "active:bg-cream-200"
        }`}
        accessibilityLabel="Increase quantity"
      >
        <Feather
          name="plus"
          size={isSmall ? 14 : 16}
          color="#1F3D2B"
        />
      </Pressable>
    </View>
  );
}
