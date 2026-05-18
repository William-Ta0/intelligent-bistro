import { Platform } from "react-native";
import type {
  CartLine,
  ChatMessage,
  ChatResponse,
  MenuItem,
} from "@/types";

const DEFAULT_DEV_HOST =
  Platform.OS === "android" ? "10.0.2.2" : "localhost";

export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, "") ??
  `http://${DEFAULT_DEV_HOST}:3000`;

export class ApiError extends Error {
  status: number;
  body?: unknown;
  constructor(message: string, status: number, body?: unknown) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  const text = await res.text();
  let body: unknown = undefined;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = text;
    }
  }
  if (!res.ok) {
    const msg =
      (body && typeof body === "object" && "message" in body
        ? String((body as { message: unknown }).message)
        : undefined) ?? `Request failed with ${res.status}`;
    throw new ApiError(msg, res.status, body);
  }
  return body as T;
}

export async function fetchMenu(): Promise<MenuItem[]> {
  const data = await request<{ items: MenuItem[] }>("/menu");
  return data.items;
}

export type SendChatArgs = {
  message: string;
  cart: CartLine[];
  history: { role: "user" | "assistant"; content: string }[];
};

export async function sendChat(args: SendChatArgs): Promise<ChatResponse> {
  return request<ChatResponse>("/chat", {
    method: "POST",
    body: JSON.stringify(args),
  });
}

export function historyForApi(
  messages: ChatMessage[],
): SendChatArgs["history"] {
  return messages.map((m) => ({ role: m.role, content: m.content }));
}
