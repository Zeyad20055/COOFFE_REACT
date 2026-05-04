import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById, products } from '../data/products';
import useCart from '../hooks/useCart';
import { formatPrice, calcDiscount } from '../utils/helpers';
import ProductCard from '../components/product/ProductCard';

// ===== ProductDetails Page =====

const ProductDetails = () => {
  const { id }      = useParams();
  const navigate    = useNavigate();
  const product     = getProductById(id);

  const { addItem, isInCart, getItemQuantity, updateQuantity } = useCart();

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        <div className="text-6xl mb-4">🍽️</div>
        <h2 className="font-display text-2xl text-coffee-700 mb-2">المنتج غير موجود</h2>
        <Link to="/menu" className="text-amber-cafe hover:underline font-arabic">← العودة للقائمة</Link>
      </div>
    );
  }

  const discount  = calcDiscount(product.price, product.oldPrice);
  const inCart    = isInCart(product.id);
  const cartQty   = getItemQuantity(product.id);
  const related   = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setQuantity(1);
  };

  return (
    <div className="page-enter min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-arabic text-coffee-400 mb-8">
          <Link to="/" className="hover:text-coffee-600 transition-colors">الرئيسية</Link>
          <span>/</span>
          <Link to="/menu" className="hover:text-coffee-600 transition-colors">القائمة</Link>
          <span>/</span>
          <span className="text-coffee-700">{product.name}</span>
        </div>

        {/* Main Product */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden bg-beige-100 shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Badges */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {product.popular && (
                <span className="bg-amber-cafe text-white font-arabic font-medium text-sm px-3 py-1 rounded-full shadow">
                  🔥 الأكثر طلباً
                </span>
              )}
              {discount && (
                <span className="bg-green-500 text-white font-bold text-sm px-3 py-1 rounded-full shadow">
                  خصم {discount}%
                </span>
              )}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            {/* Category */}
            <Link
              to={`/menu`}
              className="inline-flex items-center gap-1.5 bg-beige-100 hover:bg-beige-200 text-coffee-600 font-arabic text-sm px-3 py-1.5 rounded-full w-fit mb-4 transition-colors"
            >
              ← {product.nameEn}
            </Link>

            <h1 className="font-display text-3xl md:text-4xl text-coffee-800 mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-1">
                {'★★★★★'.split('').map((_, i) => (
                  <span
                    key={i}
                    className={`text-lg ${i < Math.floor(product.rating) ? 'text-amber-cafe' : 'text-beige-300'}`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="font-semibold text-coffee-700">{product.rating}</span>
              <span className="text-coffee-400 font-arabic text-sm">({product.reviews} تقييم)</span>
            </div>

            {/* Description */}
            <p className="text-coffee-500 font-arabic leading-relaxed text-base mb-6">
              {product.description}
            </p>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map((tag) => (
                  <span key={tag} className="bg-coffee-50 text-coffee-600 font-arabic text-xs px-3 py-1 rounded-full border border-coffee-100">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Extras */}
            {product.extras.length > 0 && (
              <div className="mb-6 p-4 bg-beige-100 rounded-xl">
                <p className="font-arabic font-semibold text-coffee-700 mb-2 text-sm">إضافات اختيارية:</p>
                <div className="flex flex-wrap gap-2">
                  {product.extras.map((extra) => (
                    <span key={extra} className="text-xs text-coffee-500 font-arabic bg-white px-3 py-1 rounded-lg shadow-sm">
                      {extra}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-display text-4xl text-coffee-700 font-semibold">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-coffee-300 line-through font-body text-lg">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            {/* Quantity + Add to Cart */}
            {inCart ? (
              <div className="space-y-3">
                <div className="flex items-center gap-4 bg-beige-100 rounded-2xl p-3 w-fit">
                  <button
                    onClick={() => updateQuantity(product.id, cartQty - 1)}
                    className="w-10 h-10 rounded-xl bg-white text-coffee-700 font-bold text-xl flex items-center justify-center hover:bg-coffee-100 shadow-sm transition-colors"
                  >
                    −
                  </button>
                  <span className="font-arabic font-bold text-coffee-700 text-xl w-8 text-center">
                    {cartQty}
                  </span>
                  <button
                    onClick={() => updateQuantity(product.id, cartQty + 1)}
                    className="w-10 h-10 rounded-xl bg-coffee-500 text-white font-bold text-xl flex items-center justify-center hover:bg-coffee-600 shadow-sm transition-colors"
                  >
                    +
                  </button>
                </div>
                <Link
                  to="/cart"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-forest-500 hover:bg-forest-600 text-white font-arabic font-semibold text-base rounded-xl transition-all duration-200 shadow-sm"
                >
                  🛒 اذهب للسلة
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                {/* Qty Selector */}
                <div className="flex items-center gap-2 bg-beige-100 rounded-xl p-1.5">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-lg bg-white text-coffee-700 font-bold flex items-center justify-center hover:bg-coffee-100 shadow-sm transition-colors"
                  >
                    −
                  </button>
                  <span className="font-arabic font-bold text-coffee-700 text-lg w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-lg bg-coffee-500 text-white font-bold flex items-center justify-center hover:bg-coffee-600 shadow-sm transition-colors"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-grow py-3.5 bg-amber-cafe hover:bg-orange-500 text-white font-arabic font-semibold text-lg rounded-xl transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
                >
                  🛒 أضف للسلة — {formatPrice(product.price * quantity)}
                </button>
              </div>
            )}

            {/* Delivery Note */}
            <div className="mt-4 flex items-center gap-2 text-coffee-400 font-arabic text-sm">
              <span>🚴</span>
              <span>توصيل سريع في ٢٥-٤٥ دقيقة</span>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section>
            <h2 className="font-display text-2xl text-coffee-700 mb-6">منتجات مشابهة</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
