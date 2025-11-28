'use client';

import { createContext, useReducer, useEffect, ReactNode, useMemo } from 'react';
import type { CartItem, Product } from '@/lib/types';

type CartState = {
  cartItems: CartItem[];
};

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; size: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { itemId: string; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { itemId: string } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_STATE'; payload: CartState };

const initialState: CartState = {
  cartItems: [],
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size } = action.payload;
      const itemId = `${product.id}-${size}`;
      const existingItem = state.cartItems.find((item) => item.id === itemId);

      if (existingItem) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return {
        ...state,
        cartItems: [...state.cartItems, { id: itemId, product, size, quantity: 1 }],
      };
    }
    case 'UPDATE_QUANTITY': {
      const { itemId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          cartItems: state.cartItems.filter((item) => item.id !== itemId),
        };
      }
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.id === itemId ? { ...item, quantity } : item
        ),
      };
    }
    case 'REMOVE_ITEM': {
      return {
        ...state,
        cartItems: state.cartItems.filter((item) => item.id !== action.payload.itemId),
      };
    }
    case 'CLEAR_CART': {
      return { ...state, cartItems: [] };
    }
    case 'SET_STATE': {
      return action.payload;
    }
    default:
      return state;
  }
}

type CartContextType = {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  totalItems: number;
  totalPrice: number;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    try {
      const storedState = localStorage.getItem('cartState');
      if (storedState) {
        dispatch({ type: 'SET_STATE', payload: JSON.parse(storedState) });
      }
    } catch (error) {
      console.error('Could not load cart from local storage', error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('cartState', JSON.stringify(state));
    } catch (error) {
      console.error('Could not save cart to local storage', error);
    }
  }, [state]);

  const totalItems = useMemo(() => {
    return state.cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [state.cartItems]);

  const totalPrice = useMemo(() => {
    return state.cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [state.cartItems]);

  return (
    <CartContext.Provider value={{ state, dispatch, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}
