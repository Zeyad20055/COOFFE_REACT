import { Link } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';

// ===== CartItem Component =====

const CartItem = ({ item }) => {
  const { removeItem, updateQuantity } = useCart();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-beige-200 last:border-0 animate-fade-in">
      {/* Product Image */}
      <Link to={`/product/${item.id}`} className="flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 object-cover rounded-xl border border-beige-200"
        />
      </Link>

      {/* Info */}
      <div className="flex-grow min-w-0">
        <Link to={`/product/${item.id}`}>
          <h4 className="font-arabic font-semibold text-coffee-800 hover:text-coffee-600 transition-colors line-clamp-1">
            {item.name}
          </h4>
        </Link>
        <p className="text-coffee-500 font-display text-sm mt-0.5">
          {formatPrice(item.price)} × {item.quantity}
        </p>
        <p className="text-coffee-700 font-display font-semibold text-base">
          = {formatPrice(item.price * item.quantity)}
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        {/* Quantity */}
        <div className="flex items-center gap-2 bg-beige-100 rounded-xl p-1">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="w-7 h-7 rounded-lg bg-white text-coffee-700 font-bold flex items-center justify-center hover:bg-coffee-100 shadow-sm transition-colors"
          >
            −
          </button>
          <span className="font-arabic font-semibold text-coffee-700 w-6 text-center text-sm">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-7 h-7 rounded-lg bg-coffee-500 text-white font-bold flex items-center justify-center hover:bg-coffee-600 shadow-sm transition-colors"
          >
            +
          </button>
        </div>

        {/* Remove */}
        <button
          onClick={() => removeItem(item.id)}
          className="text-xs text-red-400 hover:text-red-600 font-arabic transition-colors flex items-center gap-1"
        >
          🗑 حذف
        </button>
      </div>
    </div>
  );
};

export default CartItem;
