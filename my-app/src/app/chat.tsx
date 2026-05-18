import React, { useEffect, useRef } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import { useChat } from "@/state/ChatContext";
import { useCart } from "@/state/CartContext";
import { ChatBubble, TypingBubble } from "@/components/ChatBubble";
import { ChatComposer } from "@/components/ChatComposer";
import { SuggestionChips } from "@/components/SuggestionChips";
import { formatPrice } from "@/utils/format";

const SUGGESTIONS = [
  "What's vegetarian?",
  "Surprise me with two mains",
  "Add a cola and large fries",
  "Make it spicier",
  "Clear my cart",
];

type Row =
  | { kind: "message"; id: string; role: "user" | "assistant"; content: string }
  | { kind: "typing"; id: "typing" };

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const { messages, pending, sendMessage } = useChat();
  const { itemCount, subtotal } = useCart();
  const listRef = useRef<FlatList<Row>>(null);

  const rows: Row[] = [
    ...messages.map((m) => ({
      kind: "message" as const,
      id: m.id,
      role: m.role,
      content: m.content,
    })),
    ...(pending ? [{ kind: "typing" as const, id: "typing" as const }] : []),
  ];

  useEffect(() => {
    const id = setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 80);
    return () => clearTimeout(id);
  }, [rows.length]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1, backgroundColor: "#FBF8F3" }}
      keyboardVerticalOffset={Platform.OS === "ios" ? 84 : 0}
    >
      <View
        className="px-4 pt-3 pb-2 bg-cream-50"
        style={{ paddingTop: insets.top + 8 }}
      >
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="font-body text-[11px] text-coffee-500 uppercase tracking-[3px]">
              Assistant
            </Text>
            <Text className="font-display text-[24px] text-ink-900 mt-0.5">
              Tell us what you're craving
            </Text>
          </View>
          {itemCount > 0 && (
            <View className="px-3 py-1.5 bg-forest-700/10 rounded-full flex-row items-center gap-1.5">
              <Feather name="shopping-bag" size={12} color="#1F3D2B" />
              <Text className="font-display text-[12px] text-forest-700">
                {itemCount} · {formatPrice(subtotal)}
              </Text>
            </View>
          )}
        </View>
      </View>

      <FlatList
        ref={listRef}
        data={rows}
        keyExtractor={(r) => r.id}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 8,
          gap: 4,
        }}
        renderItem={({ item }) => {
          if (item.kind === "typing") return <TypingBubble />;
          return (
            <ChatBubble
              message={{
                id: item.id,
                role: item.role,
                content: item.content,
                timestamp: 0,
              }}
            />
          );
        }}
        onContentSizeChange={() =>
          listRef.current?.scrollToEnd({ animated: true })
        }
      />

      <View style={{ paddingBottom: insets.bottom + 8 }}>
        <View className="py-2">
          <SuggestionChips
            suggestions={SUGGESTIONS}
            onPick={sendMessage}
            disabled={pending}
          />
        </View>
        <View className="px-3 pb-1">
          <ChatComposer
            onSend={sendMessage}
            disabled={pending}
            placeholder={
              pending ? "Thinking…" : "Add, remove, ask what's good…"
            }
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
