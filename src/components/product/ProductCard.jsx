import { Link } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import { formatPrice, calcDiscount } from '../../utils/helpers';

// ===== ProductCard Component =====

const ProductCard = ({ product }) => {
  const { addItem, isInCart, getItemQuantity, updateQuantity } = useCart();
  const inCart   = isInCart(product.id);
  const quantity = getItemQuantity(product.id);
  const discount = calcDiscount(product.price, product.oldPrice);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative overflow-hidden block">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          {product.popular && (
            <span className="bg-amber-cafe text-white text-xs font-arabic font-medium px-2.5 py-1 rounded-full shadow">
              🔥 الأكثر طلبًا
            </span>
          )}
          {discount && (
            <span className="bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
              -{discount}%
            </span>
          )}
        </div>
      </Link>

      {/* Body */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Name & Rating */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-arabic font-semibold text-coffee-800 hover:text-coffee-600 transition-colors line-clamp-1 text-base">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 mt-1 mb-2">
          <span className="text-amber-cafe text-sm">★</span>
          <span className="text-sm font-medium text-coffee-700">{product.rating}</span>
          <span className="text-xs text-coffee-300">({product.reviews} تقييم)</span>
        </div>

        <p className="text-coffee-400 text-xs font-arabic line-clamp-2 leading-relaxed flex-grow">
          {product.description}
        </p>

        {/* Price + Action */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-beige-200">
          <div>
            <span className="font-display text-lg text-coffee-700 font-semibold">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-xs text-coffee-300 line-through mr-1.5 font-body">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          {/* Cart Controls */}
          {inCart ? (
            <div className="flex items-center gap-2 bg-coffee-50 rounded-xl p-1">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="w-7 h-7 rounded-lg bg-white text-coffee-700 font-bold text-sm flex items-center justify-center hover:bg-coffee-100 shadow-sm transition-colors"
              >
                −
              </button>
              <span className="font-arabic font-semibold text-coffee-700 text-sm min-w-[1rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="w-7 h-7 rounded-lg bg-coffee-500 text-white font-bold text-sm flex items-center justify-center hover:bg-coffee-600 shadow-sm transition-colors"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={() => addItem(product)}
              className="flex items-center gap-1.5 px-4 py-2 bg-coffee-500 hover:bg-coffee-600 text-white text-sm font-arabic font-medium rounded-xl transition-all duration-200 shadow-sm hover:shadow active:scale-95"
            >
              <span>+</span> أضف
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
