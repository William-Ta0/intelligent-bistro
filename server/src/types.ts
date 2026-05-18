export type Category = "mains" | "sides" | "drinks" | "desserts";

export type Tag =
  | "spicy"
  | "vegetarian"
  | "vegan"
  | "gluten-free"
  | "popular"
  | "new"
  | "chef-pick";

export type SizeOption = {
  id: string;
  label: string;
  priceDelta: number;
};

export type ModifierOption = {
  id: string;
  label: string;
  priceDelta: number;
};

export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  imageUrl: string;
  sizes?: SizeOption[];
  modifiers?: ModifierOption[];
  tags?: Tag[];
};

export type CartLine = {
  id: string;
  itemId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  sizeId?: string;
  modifierIds?: string[];
  notes?: string;
};

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

export type AIAction =
  | {
      type: "add";
      itemId: string;
      quantity: number;
      sizeId?: string;
      modifierIds?: string[];
      notes?: string;
    }
  | { type: "remove"; lineId: string }
  | { type: "update"; lineId: string; quantity: number }
  | { type: "clear" }
  | { type: "noop"; reason: string };

export type ChatRequest = {
  message: string;
  cart: CartLine[];
  history: ChatMessage[];
};

export type ChatResponse = {
  reply: string;
  actions: AIAction[];
};
