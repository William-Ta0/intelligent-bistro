import React, { useState } from "react";
import { Pressable, TextInput, View, Platform } from "react-native";
import { Feather } from "@expo/vector-icons";

type Props = {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
};

export function ChatComposer({
  onSend,
  disabled,
  placeholder = "Ask for anything…",
}: Props) {
  const [text, setText] = useState("");

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  };

  const canSend = !disabled && text.trim().length > 0;

  return (
    <View
      className="flex-row items-end gap-2 px-3 py-2 bg-white rounded-full border border-cream-200"
      style={{
        shadowColor: "#140E08",
        shadowOpacity: 0.06,
        shadowRadius: 14,
        shadowOffset: { width: 0, height: 6 },
        elevation: 2,
      }}
    >
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder={placeholder}
        placeholderTextColor="#A29A91"
        multiline
        editable={!disabled}
        onSubmitEditing={Platform.OS === "web" ? submit : undefined}
        blurOnSubmit={Platform.OS === "web"}
        returnKeyType="send"
        className="flex-1 font-body text-[15px] text-ink-900 px-2 py-2 max-h-32"
        style={{ outlineWidth: 0 } as never}
      />
      <Pressable
        onPress={submit}
        disabled={!canSend}
        hitSlop={8}
        className={`w-10 h-10 rounded-full items-center justify-center ${
          canSend ? "bg-forest-700 active:bg-forest-800" : "bg-cream-200"
        }`}
        accessibilityLabel="Send message"
      >
        <Feather
          name="arrow-up"
          size={20}
          color={canSend ? "#FBF8F3" : "#A29A91"}
        />
      </Pressable>
    </View>
  );
}
