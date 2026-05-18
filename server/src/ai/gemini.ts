import {
  GoogleGenerativeAI,
  type GenerativeModel,
} from "@google/generative-ai";
import { chatResponseSchema } from "./schema.js";
import { SYSTEM_INSTRUCTION, buildUserMessage } from "./prompt.js";
import { MENU } from "../data/menu.js";
import type {
  AIAction,
  CartLine,
  ChatMessage,
  ChatResponse,
} from "../types.js";

const MODEL_NAME = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";

let cachedModel: GenerativeModel | null = null;

function getModel(): GenerativeModel {
  if (cachedModel) return cachedModel;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set. Copy server/.env.example to server/.env and add your key.",
    );
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  cachedModel = genAI.getGenerativeModel({
    model: MODEL_NAME,
    systemInstruction: SYSTEM_INSTRUCTION,
    generationConfig: {
      responseMimeType: "application/json",
      // @ts-expect-error — SchemaType const enums are compatible at runtime
      responseSchema: chatResponseSchema,
      temperature: 0.4,
    },
  });
  return cachedModel;
}

export async function generateChatResponse(
  message: string,
  cart: CartLine[],
  history: ChatMessage[],
): Promise<ChatResponse> {
  const model = getModel();

  const historyForGemini = history
    .filter((m) => m.content.trim().length > 0)
    .map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.content }],
    }));

  const chat = model.startChat({ history: historyForGemini });
  const userMessage = buildUserMessage(message, MENU, cart);
  const result = await chat.sendMessage(userMessage);
  const text = result.response.text();

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch (err) {
    throw new Error(
      `Gemini returned non-JSON output: ${text.slice(0, 200)}`,
    );
  }

  if (
    typeof parsed !== "object" ||
    parsed === null ||
    typeof (parsed as { reply?: unknown }).reply !== "string" ||
    !Array.isArray((parsed as { actions?: unknown }).actions)
  ) {
    throw new Error("Gemini response missing required fields.");
  }

  return {
    reply: (parsed as { reply: string }).reply,
    actions: (parsed as { actions: AIAction[] }).actions,
  };
}
