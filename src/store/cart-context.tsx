'use client';

import { createContext, useContext, useReducer, useState, useCallback, type ReactNode } from 'react';
import { getUnitPrice, roundCurrency, type GiftCard } from '@/data/giftCards';

// =========================================
// TYPES
// =========================================

export interface CartItem {
  /** Unique line id: card + denomination amount */
  lineId: string;
  card: GiftCard;
  /** Face value of the gift card in USD */
  amount: number;
  /** Price the customer pays per unit */
  unitPrice: number;
  quantity: number;
}

export interface AddItemInput {
  card: GiftCard;
  amount: number;
  quantity?: number;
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
  totalSavings: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  acceptedTerms: boolean;
  setAcceptedTerms: (accepted: boolean) => void;
  pickerCard: GiftCard | null;
  openAmountPicker: (card: GiftCard) => void;
  closeAmountPicker: () => void;
  addItem: (input: AddItemInput) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clearCart: () => void;
}

// =========================================
// HELPERS
// =========================================

export function buildLineId(cardId: string, amount: number): string {
  return `${cardId}-${amount}`;
}

export const MAX_QUANTITY = 10;

// =========================================
// REDUCER
// =========================================

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { card, amount } = action.input;
      const quantity = action.input.quantity ?? 1;
      const lineId = buildLineId(card.id, amount);
      const existingIndex = state.items.findIndex((item) => item.lineId === lineId);

      if (existingIndex >= 0) {
        const updated = [...state.items];
        const current = updated[existingIndex];
        updated[existingIndex] = {
          ...current,
          quantity: Math.min(MAX_QUANTITY, current.quantity + quantity),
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
  const [isOpen, setIsOpen] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [pickerCard, setPickerCard] = useState<GiftCard | null>(null);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const openAmountPicker = useCallback((card: GiftCard) => {
    if (!card.inStock) return;
    setPickerCard(card);
  }, []);

  const closeAmountPicker = useCallback(() => {
    setPickerCard(null);
  }, []);

  const addItem = useCallback((input: AddItemInput) => {
    if (!input.card.inStock) return;
    dispatch({ type: 'ADD_ITEM', input });
    setPickerCard(null);
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((lineId: string) => {
    dispatch({ type: 'REMOVE_ITEM', lineId });
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', lineId, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
    setAcceptedTerms(false);
  }, []);

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = roundCurrency(
    state.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  );
  const totalFaceValue = roundCurrency(
    state.items.reduce((sum, item) => sum + item.amount * item.quantity, 0)
  );
  const totalSavings = roundCurrency(Math.max(0, totalFaceValue - totalPrice));

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        totalItems,
        totalPrice,
        totalFaceValue,
        totalSavings,
        isOpen,
        openCart,
        closeCart,
        acceptedTerms,
        setAcceptedTerms,
        pickerCard,
        openAmountPicker,
        closeAmountPicker,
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
