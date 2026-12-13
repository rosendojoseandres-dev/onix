'use client';

import { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react';
import { getUnitPrice, type GiftCard } from '@/data/giftCards';

// =========================================
// TYPES
// =========================================

export interface GiftRecipient {
  name: string;
  email: string;
  message?: string;
}

export interface CartItem {
  /** Unique line id: card + amount (+ recipient when it's a gift) */
  lineId: string;
  card: GiftCard;
  /** Face value of the gift card in USD */
  amount: number;
  /** Price the customer pays per unit */
  unitPrice: number;
  quantity: number;
  recipient?: GiftRecipient;
}

export interface AddItemInput {
  card: GiftCard;
  amount: number;
  quantity?: number;
  recipient?: GiftRecipient;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; input: AddItemInput }
  | { type: 'REMOVE_ITEM'; lineId: string }
  | { type: 'UPDATE_QUANTITY'; lineId: string; quantity: number }
  | { type: 'CLEAR_CART' };

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  totalFaceValue: number;
  addItem: (input: AddItemInput) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
}

// =========================================
// HELPERS
// =========================================

export function buildLineId(cardId: string, amount: number, recipient?: GiftRecipient): string {
  const base = `${cardId}-${amount}`;
  return recipient?.email ? `${base}-gift-${recipient.email.toLowerCase().trim()}` : base;
}

// Max units per line — digital codes are delivered individually
const MAX_QUANTITY = 10;

// =========================================
// REDUCER
// =========================================

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { card, amount, recipient } = action.input;
      const quantity = action.input.quantity ?? 1;
      const lineId = buildLineId(card.id, amount, recipient);
      const existingIndex = state.items.findIndex((item) => item.lineId === lineId);

      if (existingIndex >= 0) {
        const updated = [...state.items];
        const current = updated[existingIndex];
        updated[existingIndex] = {
          ...current,
          quantity: Math.min(MAX_QUANTITY, current.quantity + quantity),
          recipient: recipient ?? current.recipient,
        };
        return { ...state, items: updated };
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            lineId,
            card,
            amount,
            unitPrice: getUnitPrice(amount),
            quantity: Math.min(MAX_QUANTITY, quantity),
            recipient,
          },
        ],
      };
    }

    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((item) => item.lineId !== action.lineId) };

    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        return { ...state, items: state.items.filter((item) => item.lineId !== action.lineId) };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.lineId === action.lineId
            ? { ...item, quantity: Math.min(MAX_QUANTITY, action.quantity) }
            : item
        ),
      };
    }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    default:
      return state;
  }
}

// =========================================
// CONTEXT
// =========================================

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const addItem = useCallback((input: AddItemInput) => {
    dispatch({ type: 'ADD_ITEM', input });
  }, []);

  const removeItem = useCallback((lineId: string) => {
    dispatch({ type: 'REMOVE_ITEM', lineId });
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', lineId, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = state.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalFaceValue = state.items.reduce((sum, item) => sum + item.amount * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        totalItems,
        totalPrice,
        totalFaceValue,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export { MAX_QUANTITY };
