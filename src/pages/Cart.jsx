import { Link } from 'react-router-dom';
import useCart from '../hooks/useCart';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import Button from '../components/common/Button';

// ===== Cart Page =====

const Cart = () => {
  const { items, clearCart, itemCount } = useCart();

  if (items.length === 0) {
    return (
      <div className="page-enter min-h-screen flex flex-col items-center justify-center pt-20 px-4">
        <div className="text-center max-w-md">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="font-display text-3xl text-coffee-700 mb-3">السلة فارغة</h2>
          <p className="text-coffee-400 font-arabic mb-8">
            لم تضف أي منتجات بعد. استعرض قائمتنا الشهية وأضف ما يعجبك!
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-coffee-500 hover:bg-coffee-600 text-white font-arabic font-semibold text-lg rounded-xl transition-all duration-200 shadow-md"
          >
            استعرض القائمة →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter min-h-screen pt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl text-coffee-700">سلة التسوق</h1>
            <p className="text-coffee-400 font-arabic text-sm mt-1">{itemCount} منتج في سلتك</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCart}
            className="text-red-400 hover:text-red-600 hover:bg-red-50"
          >
            🗑 مسح الكل
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-5">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {/* Continue Shopping */}
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 mt-4 text-coffee-500 hover:text-coffee-700 font-arabic text-sm transition-colors"
            >
              ← متابعة التسوق
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
