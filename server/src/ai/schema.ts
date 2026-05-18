import { SchemaType } from "@google/generative-ai";

export const chatResponseSchema = {
  type: SchemaType.OBJECT,
  description:
    "Structured reply for the conversational ordering assistant.",
  properties: {
    reply: {
      type: SchemaType.STRING,
      description:
        "One or two warm, concise sentences confirming what was done, or asking a clarifying question.",
    },
    actions: {
      type: SchemaType.ARRAY,
      description:
        "Ordered list of cart mutations to apply. Empty when the user is only asking a question.",
      items: {
        type: SchemaType.OBJECT,
        properties: {
          type: {
            type: SchemaType.STRING,
            description:
              "One of: add (add a menu item to cart), remove (remove a specific cart line), update (change quantity of a specific cart line), clear (empty the cart), noop (cannot fulfill — explain in reason).",
            enum: ["add", "remove", "update", "clear", "noop"],
            format: "enum",
          },
          itemId: {
            type: SchemaType.STRING,
            description:
              "Menu item id from MENU. Required for 'add'. Omit otherwise.",
            nullable: true,
          },
          lineId: {
            type: SchemaType.STRING,
            description:
              "Cart line id from CURRENT CART. Required for 'remove' and 'update'.",
            nullable: true,
          },
          quantity: {
            type: SchemaType.INTEGER,
            description:
              "Quantity. Required for 'add' (>=1) and 'update' (>=0; 0 removes the line).",
            nullable: true,
          },
          sizeId: {
            type: SchemaType.STRING,
            description:
              "Size id from the item's sizes list. Optional, only relevant for 'add'.",
            nullable: true,
          },
          modifierIds: {
            type: SchemaType.ARRAY,
            description:
              "Modifier ids from the item's modifiers list. Optional, only relevant for 'add'.",
            items: { type: SchemaType.STRING },
            nullable: true,
          },
          notes: {
            type: SchemaType.STRING,
            description:
              "Special instructions from the guest (e.g. 'no ice'). Optional.",
            nullable: true,
          },
          reason: {
            type: SchemaType.STRING,
            description:
              "Why a 'noop' was issued (e.g. item not on menu). Required for 'noop'.",
            nullable: true,
          },
        },
        required: ["type"],
      },
    },
  },
  required: ["reply", "actions"],
} as const;
