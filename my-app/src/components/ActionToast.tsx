import React, { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

type Variant = "success" | "info" | "warning";

type Props = {
  visible: boolean;
  title: string;
  detail?: string;
  variant?: Variant;
  onDismiss: () => void;
  autoHideMs?: number;
};

const VARIANT_STYLE: Record<
  Variant,
  { bg: string; text: string; icon: keyof typeof Feather.glyphMap; iconColor: string }
> = {
  success: {
    bg: "bg-forest-700",
    text: "text-cream-50",
    icon: "check",
    iconColor: "#FBF8F3",
  },
  info: {
    bg: "bg-ink-900",
    text: "text-cream-50",
    icon: "info",
    iconColor: "#FBF8F3",
  },
  warning: {
    bg: "bg-tomato-500",
    text: "text-cream-50",
    icon: "alert-triangle",
    iconColor: "#FBF8F3",
  },
};

export function ActionToast({
  visible,
  title,
  detail,
  variant = "success",
  onDismiss,
  autoHideMs = 2800,
}: Props) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    if (visible) {
      opacity.value = withTiming(1, {
        duration: 220,
        easing: Easing.out(Easing.cubic),
      });
      translateY.value = withTiming(0, {
        duration: 280,
        easing: Easing.out(Easing.cubic),
      });
      const timer = setTimeout(() => {
        onDismiss();
      }, autoHideMs);
      return () => clearTimeout(timer);
    } else {
      opacity.value = withTiming(0, { duration: 180 });
      translateY.value = withTiming(20, { duration: 180 });
    }
  }, [visible, opacity, translateY, autoHideMs, onDismiss]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  if (!visible) return null;

  const style = VARIANT_STYLE[variant];

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        {
          position: "absolute",
          left: 16,
          right: 16,
          bottom: 96,
          alignItems: "center",
        },
        animatedStyle,
      ]}
    >
      <Pressable
        onPress={onDismiss}
        className={`flex-row items-center gap-3 px-4 py-3 rounded-full ${style.bg}`}
        style={{
          maxWidth: 480,
          shadowColor: "#000",
          shadowOpacity: 0.18,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 6 },
          elevation: 6,
        }}
      >
        <Feather name={style.icon} size={18} color={style.iconColor} />
        <View className="flex-shrink">
          <Text className={`font-display text-[14px] ${style.text}`}>
            {title}
          </Text>
          {detail ? (
            <Text
              className={`font-body text-[12px] opacity-90 ${style.text}`}
              numberOfLines={2}
            >
              {detail}
            </Text>
          ) : null}
        </View>
      </Pressable>
    </Animated.View>
  );
}
