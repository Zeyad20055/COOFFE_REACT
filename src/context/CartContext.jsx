import { createContext, useContext, useReducer, useEffect } from 'react';
import toast from 'react-hot-toast';
import { calcTotal, calcItemCount } from '../utils/helpers';

// ===== Initial State =====
const initialState = {
  items: JSON.parse(localStorage.getItem('cart')) || [],
};

// ===== Reducer =====
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }

    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };

    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.id !== action.payload.id) };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload.id ? { ...i, quantity: action.payload.quantity } : i
        ),
      };
    }

    case 'CLEAR_CART':
      return { ...state, items: [] };

    default:
      return state;
  }
};

// ===== Context =====
const CartContext = createContext(null);

// ===== Provider =====
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items));
  }, [state.items]);

  const addItem = (product) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
    toast.success(`تمت إضافة ${product.name} للسلة!`, {
      icon: '🛒',
      style: { fontFamily: 'Cairo, sans-serif', direction: 'rtl' },
    });
  };

  const removeItem = (productId) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
    toast.error('تم حذف المنتج من السلة', {
      style: { fontFamily: 'Cairo, sans-serif', direction: 'rtl' },
    });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const isInCart = (productId) => state.items.some((i) => i.id === productId);

  const getItemQuantity = (productId) => {
    const item = state.items.find((i) => i.id === productId);
    return item ? item.quantity : 0;
  };

  const value = {
    items:      state.items,
    total:      calcTotal(state.items),
    itemCount:  calcItemCount(state.items),
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCartContext = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCartContext must be used inside CartProvider');
  return ctx;
};

export default CartContext;
