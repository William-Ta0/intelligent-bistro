import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { historyForApi, sendChat } from "@/api/client";
import type { AIAction, ChatMessage } from "@/types";
import { useCart } from "./CartContext";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm your bistro assistant. Tell me what you're in the mood for — try \"add two spicy chicken sandwiches and a large water.\"",
  timestamp: Date.now(),
};

type ToastInfo = {
  id: string;
  title: string;
  detail?: string;
  variant: "success" | "info" | "warning";
};

type ChatContextValue = {
  messages: ChatMessage[];
  pending: boolean;
  error?: string;
  toast?: ToastInfo;
  sendMessage: (text: string) => Promise<void>;
  resetConversation: () => void;
  dismissToast: () => void;
};

const ChatContext = createContext<ChatContextValue | null>(null);

let _msgCounter = 0;
function genId(): string {
  _msgCounter += 1;
  return `msg_${Date.now().toString(36)}_${_msgCounter.toString(36)}`;
}

function summarizeActions(actions: AIAction[], menu: { id: string; name: string }[]): {
  title: string;
  detail?: string;
  variant: ToastInfo["variant"];
} | null {
  if (actions.length === 0) return null;

  const adds = actions.filter((a) => a.type === "add");
  const removes = actions.filter((a) => a.type === "remove");
  const updates = actions.filter((a) => a.type === "update");
  const clears = actions.filter((a) => a.type === "clear");
  const noops = actions.filter((a) => a.type === "noop");

  if (clears.length > 0) {
    return { title: "Cart cleared", variant: "info" };
  }
  if (adds.length > 0) {
    const totalQty = adds.reduce(
      (sum, a) => sum + (a.type === "add" ? a.quantity : 0),
      0,
    );
    const first = adds[0];
    if (first.type !== "add") return null;
    const name =
      menu.find((m) => m.id === first.itemId)?.name ?? first.itemId;
    const extra = adds.length > 1 ? ` and ${adds.length - 1} more` : "";
    return {
      title: `Added ${totalQty} item${totalQty === 1 ? "" : "s"}`,
      detail: `${name}${extra}`,
      variant: "success",
    };
  }
  if (updates.length > 0) {
    return { title: "Cart updated", variant: "success" };
  }
  if (removes.length > 0) {
    return { title: "Removed from cart", variant: "info" };
  }
  if (noops.length > 0) {
    const noop = noops[0];
    if (noop.type !== "noop") return null;
    return { title: "Couldn't do that", detail: noop.reason, variant: "warning" };
  }
  return null;
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { lines, applyAiActions, menu } = useCart();
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [toast, setToast] = useState<ToastInfo | undefined>();

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || pending) return;

      const userMsg: ChatMessage = {
        id: genId(),
        role: "user",
        content: trimmed,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setPending(true);
      setError(undefined);

      try {
        const priorHistory = messages.filter((m) => m.id !== "welcome");
        const result = await sendChat({
          message: trimmed,
          cart: lines,
          history: historyForApi(priorHistory),
        });

        const assistantMsg: ChatMessage = {
          id: genId(),
          role: "assistant",
          content: result.reply,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, assistantMsg]);

        if (result.actions.length > 0) {
          applyAiActions(result.actions);
          const summary = summarizeActions(result.actions, menu);
          if (summary) {
            setToast({ id: genId(), ...summary });
          }
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "Something went wrong.";
        setError(msg);
        const errorMsg: ChatMessage = {
          id: genId(),
          role: "assistant",
          content: `Sorry — I hit an error reaching the kitchen brain (${msg}). Please try again.`,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, errorMsg]);
        setToast({
          id: genId(),
          title: "Couldn't reach the assistant",
          detail: msg,
          variant: "warning",
        });
      } finally {
        setPending(false);
      }
    },
    [pending, messages, lines, applyAiActions, menu],
  );

  const resetConversation = useCallback(() => {
    setMessages([WELCOME_MESSAGE]);
    setError(undefined);
  }, []);

  const dismissToast = useCallback(() => setToast(undefined), []);

  const value = useMemo<ChatContextValue>(
    () => ({
      messages,
      pending,
      error,
      toast,
      sendMessage,
      resetConversation,
      dismissToast,
    }),
    [messages, pending, error, toast, sendMessage, resetConversation, dismissToast],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used within ChatProvider");
  return ctx;
}
