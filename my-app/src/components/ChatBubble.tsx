import React from "react";
import { Text, View } from "react-native";
import type { ChatMessage } from "@/types";

export function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <View
      className={`max-w-[82%] my-1 ${
        isUser ? "self-end" : "self-start"
      }`}
    >
      <View
        className={`px-4 py-3 ${
          isUser
            ? "bg-forest-700 rounded-3xl rounded-br-md"
            : "bg-white rounded-3xl rounded-bl-md"
        }`}
        style={
          !isUser
            ? {
                shadowColor: "#140E08",
                shadowOpacity: 0.05,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 2 },
                elevation: 1,
              }
            : undefined
        }
      >
        <Text
          className={`font-body text-[15px] leading-[22px] ${
            isUser ? "text-cream-50" : "text-ink-900"
          }`}
        >
          {message.content}
        </Text>
      </View>
    </View>
  );
}

export function TypingBubble() {
  return (
    <View className="self-start max-w-[82%] my-1">
      <View
        className="px-4 py-3 bg-white rounded-3xl rounded-bl-md flex-row items-center gap-1.5"
        style={{
          shadowColor: "#140E08",
          shadowOpacity: 0.05,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 2 },
          elevation: 1,
        }}
      >
        <TypingDot delay={0} />
        <TypingDot delay={120} />
        <TypingDot delay={240} />
      </View>
    </View>
  );
}

function TypingDot({ delay }: { delay: number }) {
  const [opacity, setOpacity] = React.useState(0.3);
  React.useEffect(() => {
    let mounted = true;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      if (!mounted) return;
      let on = false;
      timer = setInterval(() => {
        on = !on;
        setOpacity(on ? 0.9 : 0.3);
      }, 360);
    }, delay);
    return () => {
      mounted = false;
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [delay]);
  return (
    <View
      className="w-1.5 h-1.5 rounded-full bg-ink-500"
      style={{ opacity }}
    />
  );
}
