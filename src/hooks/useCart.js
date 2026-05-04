import { useCartContext } from '../context/CartContext';

// ===== useCart Hook =====
// Wrapper around CartContext for cleaner imports
const useCart = () => {
  return useCartContext();
};

export default useCart;
