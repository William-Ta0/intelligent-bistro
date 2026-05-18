import type { MenuItem } from "@/types";

// Local fallback used when the server is unreachable.
// Kept in sync with server/src/data/menu.ts.
export const FALLBACK_MENU: MenuItem[] = [
  {
    id: "spicy-chicken-sandwich",
    name: "Nashville Spicy Chicken Sandwich",
    category: "mains",
    price: 13.5,
    description:
      "Buttermilk-fried chicken thigh tossed in cayenne honey, pickles, and slaw on a toasted brioche bun.",
    imageUrl:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80",
    modifiers: [
      { id: "extra-spicy", label: "Extra spicy", priceDelta: 0 },
      { id: "no-pickles", label: "No pickles", priceDelta: 0 },
      { id: "add-cheese", label: "Add American cheese", priceDelta: 1.5 },
      { id: "add-bacon", label: "Add bacon", priceDelta: 2.0 },
    ],
    tags: ["spicy", "popular"],
  },
  {
    id: "smashburger",
    name: "Double Smashburger",
    category: "mains",
    price: 14.0,
    description:
      "Two thin-pressed beef patties, melty cheddar, caramelized onions, and house sauce on a potato bun.",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    modifiers: [
      { id: "no-onions", label: "No onions", priceDelta: 0 },
      { id: "add-bacon", label: "Add bacon", priceDelta: 2.0 },
      { id: "add-egg", label: "Add fried egg", priceDelta: 1.5 },
    ],
    tags: ["popular", "chef-pick"],
  },
  {
    id: "harvest-bowl",
    name: "Harvest Grain Bowl",
    category: "mains",
    price: 12.0,
    description:
      "Farro, roasted squash, kale, pomegranate, toasted almonds, and a maple-tahini drizzle.",
    imageUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    modifiers: [
      { id: "add-chicken", label: "Add grilled chicken", priceDelta: 4.0 },
      { id: "add-salmon", label: "Add seared salmon", priceDelta: 6.0 },
      { id: "add-tofu", label: "Add crispy tofu", priceDelta: 3.0 },
    ],
    tags: ["vegetarian", "gluten-free", "new"],
  },
  {
    id: "margherita-flatbread",
    name: "Margherita Flatbread",
    category: "mains",
    price: 11.5,
    description:
      "Wood-fired flatbread, San Marzano tomatoes, fior di latte, basil, finishing olive oil.",
    imageUrl:
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=900&q=80",
    modifiers: [
      { id: "add-prosciutto", label: "Add prosciutto", priceDelta: 3.5 },
      { id: "add-arugula", label: "Add arugula", priceDelta: 1.5 },
      { id: "add-chili", label: "Add chili flakes", priceDelta: 0 },
    ],
    tags: ["vegetarian"],
  },
  {
    id: "truffle-fries",
    name: "Truffle Parmesan Fries",
    category: "sides",
    price: 7.0,
    description:
      "Hand-cut russets, truffle oil, shaved parmesan, parsley, lemon zest. Comes with garlic aioli.",
    imageUrl:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
    sizes: [
      { id: "regular", label: "Regular", priceDelta: 0 },
      { id: "large", label: "Large", priceDelta: 3.0 },
    ],
    tags: ["popular", "vegetarian"],
  },
  {
    id: "crispy-brussels",
    name: "Crispy Brussels Sprouts",
    category: "sides",
    price: 8.0,
    description:
      "Flash-fried sprouts, fish sauce caramel, chili, mint, crushed peanuts.",
    imageUrl:
      "https://images.unsplash.com/photo-1535400255456-eaf0ea0eba6b?auto=format&fit=crop&w=900&q=80",
    tags: ["gluten-free", "chef-pick"],
  },
  {
    id: "house-salad",
    name: "Little Gem House Salad",
    category: "sides",
    price: 6.5,
    description:
      "Little gem lettuce, breakfast radish, shaved pecorino, lemon-anchovy vinaigrette.",
    imageUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    modifiers: [
      { id: "no-anchovy", label: "No anchovy", priceDelta: 0 },
      { id: "add-avocado", label: "Add avocado", priceDelta: 2.0 },
    ],
    tags: ["vegetarian", "gluten-free"],
  },
  {
    id: "mac-and-cheese",
    name: "Cast-Iron Mac & Cheese",
    category: "sides",
    price: 8.5,
    description:
      "Cavatappi, three-cheese béchamel, toasted herb breadcrumbs, baked bubbling.",
    imageUrl:
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=900&q=80",
    modifiers: [
      { id: "add-bacon", label: "Add bacon", priceDelta: 2.0 },
      { id: "add-jalapenos", label: "Add jalapeños", priceDelta: 1.0 },
    ],
    tags: ["vegetarian", "popular"],
  },
  {
    id: "cola",
    name: "Mexican Cola",
    category: "drinks",
    price: 3.5,
    description: "Cane-sugar cola in a glass bottle, served ice cold.",
    imageUrl:
      "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=900&q=80",
    tags: ["popular"],
  },
  {
    id: "lemonade",
    name: "House Lemonade",
    category: "drinks",
    price: 4.0,
    description:
      "Fresh-squeezed Meyer lemons, a touch of cane sugar, optional mint or strawberry.",
    imageUrl:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
    sizes: [
      { id: "regular", label: "Regular", priceDelta: 0 },
      { id: "large", label: "Large", priceDelta: 1.5 },
    ],
    modifiers: [
      { id: "mint", label: "Add mint", priceDelta: 0 },
      { id: "strawberry", label: "Add strawberry", priceDelta: 1.0 },
    ],
    tags: ["vegan"],
  },
  {
    id: "bottled-water",
    name: "Still Water",
    category: "drinks",
    price: 2.0,
    description: "Filtered still water in a recyclable bottle.",
    imageUrl:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=80",
    sizes: [
      { id: "regular", label: "Regular (12 oz)", priceDelta: 0 },
      { id: "large", label: "Large (20 oz)", priceDelta: 1.5 },
    ],
    tags: ["vegan", "gluten-free"],
  },
  {
    id: "cold-brew",
    name: "Slow-Drip Cold Brew",
    category: "drinks",
    price: 4.5,
    description:
      "16-hour cold brew, single-origin Ethiopian, finished with a splash of oat milk on request.",
    imageUrl:
      "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=900&q=80",
    sizes: [
      { id: "regular", label: "Regular", priceDelta: 0 },
      { id: "large", label: "Large", priceDelta: 1.5 },
    ],
    modifiers: [
      { id: "oat-milk", label: "Oat milk", priceDelta: 0.75 },
      { id: "vanilla", label: "Vanilla syrup", priceDelta: 0.5 },
    ],
    tags: ["new"],
  },
  {
    id: "chocolate-tart",
    name: "Dark Chocolate Tart",
    category: "desserts",
    price: 8.0,
    description:
      "Bittersweet ganache, sea salt, hazelnut crust, cocoa nibs, crème fraîche quenelle.",
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    tags: ["vegetarian", "chef-pick"],
  },
  {
    id: "olive-oil-cake",
    name: "Olive Oil Citrus Cake",
    category: "desserts",
    price: 7.5,
    description:
      "Moist olive-oil sponge, candied orange, whipped mascarpone, pistachio crumble.",
    imageUrl:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
    tags: ["vegetarian", "new"],
  },
];

export function findMenuItem(
  menu: MenuItem[],
  id: string,
): MenuItem | undefined {
  return menu.find((item) => item.id === id);
}

export function computeUnitPrice(
  item: MenuItem,
  sizeId?: string,
  modifierIds?: string[],
): number {
  let price = item.price;
  if (sizeId) {
    const size = item.sizes?.find((s) => s.id === sizeId);
    if (size) price += size.priceDelta;
  }
  if (modifierIds?.length) {
    for (const modId of modifierIds) {
      const mod = item.modifiers?.find((m) => m.id === modId);
      if (mod) price += mod.priceDelta;
    }
  }
  return Math.round(price * 100) / 100;
}

export const CATEGORY_LABELS: Record<MenuItem["category"], string> = {
  mains: "Mains",
  sides: "Sides",
  drinks: "Drinks",
  desserts: "Desserts",
};

export const CATEGORY_ORDER: MenuItem["category"][] = [
  "mains",
  "sides",
  "drinks",
  "desserts",
];
