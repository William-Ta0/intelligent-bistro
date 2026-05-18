import { Router } from "express";
import { z } from "zod";
import { generateChatResponse } from "../ai/gemini.js";
import {
  findMenuItem,
  isValidModifier,
  isValidSize,
} from "../data/menu.js";
import type { AIAction, ChatResponse } from "../types.js";

const cartLineSchema = z.object({
  id: z.string(),
  itemId: z.string(),
  name: z.string(),
  quantity: z.number().int().min(0),
  unitPrice: z.number().nonnegative(),
  sizeId: z.string().optional(),
  modifierIds: z.array(z.string()).optional(),
  notes: z.string().optional(),
});

const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});

const chatRequestSchema = z.object({
  message: z.string().min(1).max(2000),
  cart: z.array(cartLineSchema).default([]),
  history: z.array(chatMessageSchema).default([]),
});

const MAX_QUANTITY = 20;

function validateAndClampActions(
  rawActions: unknown[],
  cartLineIds: Set<string>,
): { actions: AIAction[]; notes: string[] } {
  const out: AIAction[] = [];
  const notes: string[] = [];

  for (const raw of rawActions) {
    if (!raw || typeof raw !== "object") continue;
    const a = raw as Record<string, unknown>;
    const type = a.type;

    if (type === "add") {
      const itemId = typeof a.itemId === "string" ? a.itemId : "";
      const item = findMenuItem(itemId);
      if (!item) {
        out.push({
          type: "noop",
          reason: `We don't have "${itemId}" on the menu.`,
        });
        notes.push(`dropped add for unknown itemId="${itemId}"`);
        continue;
      }
      let quantity =
        typeof a.quantity === "number" && Number.isFinite(a.quantity)
          ? Math.floor(a.quantity)
          : 1;
      if (quantity < 1) quantity = 1;
      if (quantity > MAX_QUANTITY) {
        notes.push(`clamped quantity ${quantity} -> ${MAX_QUANTITY}`);
        quantity = MAX_QUANTITY;
      }

      const sizeId =
        typeof a.sizeId === "string" && a.sizeId && isValidSize(item, a.sizeId)
          ? a.sizeId
          : undefined;
      const modifierIds = Array.isArray(a.modifierIds)
        ? (a.modifierIds as unknown[])
            .filter(
              (m): m is string =>
                typeof m === "string" && isValidModifier(item, m),
            )
        : undefined;
      const notesField =
        typeof a.notes === "string" && a.notes.trim().length > 0
          ? a.notes
          : undefined;

      out.push({
        type: "add",
        itemId,
        quantity,
        sizeId,
        modifierIds: modifierIds && modifierIds.length > 0 ? modifierIds : undefined,
        notes: notesField,
      });
      continue;
    }

    if (type === "remove") {
      const lineId = typeof a.lineId === "string" ? a.lineId : "";
      if (!cartLineIds.has(lineId)) {
        out.push({
          type: "noop",
          reason: `That item isn't in your cart right now.`,
        });
        notes.push(`dropped remove for unknown lineId="${lineId}"`);
        continue;
      }
      out.push({ type: "remove", lineId });
      continue;
    }

    if (type === "update") {
      const lineId = typeof a.lineId === "string" ? a.lineId : "";
      if (!cartLineIds.has(lineId)) {
        out.push({
          type: "noop",
          reason: `That item isn't in your cart right now.`,
        });
        notes.push(`dropped update for unknown lineId="${lineId}"`);
        continue;
      }
      let quantity =
        typeof a.quantity === "number" && Number.isFinite(a.quantity)
          ? Math.floor(a.quantity)
          : 1;
      if (quantity < 0) quantity = 0;
      if (quantity > MAX_QUANTITY) {
        notes.push(`clamped quantity ${quantity} -> ${MAX_QUANTITY}`);
        quantity = MAX_QUANTITY;
      }
      out.push({ type: "update", lineId, quantity });
      continue;
    }

    if (type === "clear") {
      out.push({ type: "clear" });
      continue;
    }

    if (type === "noop") {
      const reason =
        typeof a.reason === "string" && a.reason.trim().length > 0
          ? a.reason
          : "We couldn't fulfill that request.";
      out.push({ type: "noop", reason });
      continue;
    }

    notes.push(`unknown action type "${String(type)}"`);
  }

  return { actions: out, notes };
}

export const chatRouter = Router();

chatRouter.post("/", async (req, res) => {
  const parseResult = chatRequestSchema.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({
      error: "Invalid request body",
      details: parseResult.error.flatten(),
    });
    return;
  }
  const { message, cart, history } = parseResult.data;

  try {
    const raw = await generateChatResponse(message, cart, history);
    const cartLineIds = new Set(cart.map((line) => line.id));
    const { actions } = validateAndClampActions(raw.actions, cartLineIds);

    const response: ChatResponse = {
      reply: raw.reply,
      actions,
    };
    res.json(response);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown error";
    const isAuth = message.includes("GEMINI_API_KEY");
    res.status(isAuth ? 503 : 500).json({
      error: isAuth ? "AI service not configured" : "AI request failed",
      message,
    });
  }
});
