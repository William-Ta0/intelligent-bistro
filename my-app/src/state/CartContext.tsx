import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { fetchMenu } from "@/api/client";
import { FALLBACK_MENU, computeUnitPrice } from "@/data/menu";
import type { AIAction, CartLine, MenuItem } from "@/types";

type MenuStatus = "idle" | "loading" | "ready" | "error";

type CartState = {
  menu: MenuItem[];
  menuStatus: MenuStatus;
  menuError?: string;
  lines: CartLine[];
};

type AddPayload = {
  itemId: string;
  quantity: number;
  sizeId?: string;
  modifierIds?: string[];
  notes?: string;
};

type CartAction =
  | { type: "SET_MENU"; payload: MenuItem[] }
  | { type: "SET_MENU_STATUS"; payload: { status: MenuStatus; error?: string } }
  | { type: "ADD"; payload: AddPayload }
  | { type: "REMOVE"; payload: { id: string } }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR" }
  | { type: "APPLY_AI"; payload: AIAction[] };

let _idCounter = 0;
function genLineId(): string {
  _idCounter += 1;
  return `line_${Date.now().toString(36)}_${_idCounter.toString(36)}`;
}

function modifierKey(modifierIds?: string[]): string {
  if (!modifierIds || modifierIds.length === 0) return "";
  return [...modifierIds].sort().join(",");
}

function findMatchingLine(
  lines: CartLine[],
  payload: AddPayload,
): CartLine | undefined {
  const key = modifierKey(payload.modifierIds);
  return lines.find(
    (line) =>
      line.itemId === payload.itemId &&
      (line.sizeId ?? "") === (payload.sizeId ?? "") &&
      modifierKey(line.modifierIds) === key &&
      (line.notes ?? "") === (payload.notes ?? ""),
  );
}

function addLine(state: CartState, payload: AddPayload): CartState {
  const item = state.menu.find((m) => m.id === payload.itemId);
  if (!item) return state;

  const existing = findMatchingLine(state.lines, payload);
  if (existing) {
    return {
      ...state,
      lines: state.lines.map((line) =>
        line.id === existing.id
          ? {
              ...line,
              quantity: Math.min(20, line.quantity + payload.quantity),
            }
          : line,
      ),
    };
  }

  const unitPrice = computeUnitPrice(
    item,
    payload.sizeId,
    payload.modifierIds,
  );
  const newLine: CartLine = {
    id: genLineId(),
    itemId: payload.itemId,
    name: item.name,
    quantity: Math.min(20, Math.max(1, payload.quantity)),
    unitPrice,
    sizeId: payload.sizeId,
    modifierIds: payload.modifierIds?.length
      ? [...payload.modifierIds]
      : undefined,
    notes: payload.notes,
  };
  return { ...state, lines: [...state.lines, newLine] };
}

function applyAi(state: CartState, actions: AIAction[]): CartState {
  let next = state;
  for (const action of actions) {
    if (action.type === "add") {
      next = addLine(next, {
        itemId: action.itemId,
        quantity: action.quantity,
        sizeId: action.sizeId,
        modifierIds: action.modifierIds,
        notes: action.notes,
      });
    } else if (action.type === "remove") {
      next = {
        ...next,
        lines: next.lines.filter((line) => line.id !== action.lineId),
      };
    } else if (action.type === "update") {
      if (action.quantity <= 0) {
        next = {
          ...next,
          lines: next.lines.filter((line) => line.id !== action.lineId),
        };
      } else {
        next = {
          ...next,
          lines: next.lines.map((line) =>
            line.id === action.lineId
              ? { ...line, quantity: Math.min(20, action.quantity) }
              : line,
          ),
        };
      }
    } else if (action.type === "clear") {
      next = { ...next, lines: [] };
    }
    // noop: nothing to do
  }
  return next;
}

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "SET_MENU":
      return { ...state, menu: action.payload };
    case "SET_MENU_STATUS":
      return {
        ...state,
        menuStatus: action.payload.status,
        menuError: action.payload.error,
      };
    case "ADD":
      return addLine(state, action.payload);
    case "REMOVE":
      return {
        ...state,
        lines: state.lines.filter((l) => l.id !== action.payload.id),
      };
    case "UPDATE_QUANTITY": {
      const q = action.payload.quantity;
      if (q <= 0) {
        return {
          ...state,
          lines: state.lines.filter((l) => l.id !== action.payload.id),
        };
      }
      return {
        ...state,
        lines: state.lines.map((l) =>
          l.id === action.payload.id
            ? { ...l, quantity: Math.min(20, q) }
            : l,
        ),
      };
    }
    case "CLEAR":
      return { ...state, lines: [] };
    case "APPLY_AI":
      return applyAi(state, action.payload);
    default:
      return state;
  }
}

const INITIAL_STATE: CartState = {
  menu: FALLBACK_MENU,
  menuStatus: "idle",
  lines: [],
};

type CartContextValue = {
  state: CartState;
  menu: MenuItem[];
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  tax: number;
  total: number;
  addItem: (payload: AddPayload) => void;
  removeLine: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  applyAiActions: (actions: AIAction[]) => void;
  refreshMenu: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

const TAX_RATE = 0.085;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  const refreshMenu = useCallback(async () => {
    dispatch({ type: "SET_MENU_STATUS", payload: { status: "loading" } });
    try {
      const items = await fetchMenu();
      dispatch({ type: "SET_MENU", payload: items });
      dispatch({ type: "SET_MENU_STATUS", payload: { status: "ready" } });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load menu";
      dispatch({
        type: "SET_MENU_STATUS",
        payload: { status: "error", error: msg },
      });
    }
  }, []);

  useEffect(() => {
    refreshMenu();
  }, [refreshMenu]);

  const itemCount = useMemo(
    () => state.lines.reduce((sum, l) => sum + l.quantity, 0),
    [state.lines],
  );
  const subtotal = useMemo(
    () =>
      Math.round(
        state.lines.reduce((sum, l) => sum + l.quantity * l.unitPrice, 0) *
          100,
      ) / 100,
    [state.lines],
  );
  const tax = useMemo(() => Math.round(subtotal * TAX_RATE * 100) / 100, [
    subtotal,
  ]);
  const total = useMemo(
    () => Math.round((subtotal + tax) * 100) / 100,
    [subtotal, tax],
  );

  const addItem = useCallback(
    (payload: AddPayload) => dispatch({ type: "ADD", payload }),
    [],
  );
  const removeLine = useCallback(
    (id: string) => dispatch({ type: "REMOVE", payload: { id } }),
    [],
  );
  const updateQuantity = useCallback(
    (id: string, quantity: number) =>
      dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } }),
    [],
  );
  const clearCart = useCallback(() => dispatch({ type: "CLEAR" }), []);
  const applyAiActions = useCallback(
    (actions: AIAction[]) => dispatch({ type: "APPLY_AI", payload: actions }),
    [],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      state,
      menu: state.menu,
      lines: state.lines,
      itemCount,
      subtotal,
      tax,
      total,
      addItem,
      removeLine,
      updateQuantity,
      clearCart,
      applyAiActions,
      refreshMenu,
    }),
    [
      state,
      itemCount,
      subtotal,
      tax,
      total,
      addItem,
      removeLine,
      updateQuantity,
      clearCart,
      applyAiActions,
      refreshMenu,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
