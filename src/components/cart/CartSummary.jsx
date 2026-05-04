import { Link, useNavigate } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import useAuth from '../../hooks/useAuth';
import { formatPrice } from '../../utils/helpers';
import toast from 'react-hot-toast';

// ===== CartSummary Component =====

const CartSummary = ({ showCheckoutBtn = true }) => {
  const { items, total, clearCart } = useCart();
  const { isAuthenticated }         = useAuth();
  const navigate                    = useNavigate();

  const DELIVERY_FEE = total >= 200 ? 0 : 25;
  const TAX          = Math.round(total * 0.14);
  const GRAND_TOTAL  = total + DELIVERY_FEE + TAX;

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('يرجى تسجيل الدخول أولاً', {
        style: { fontFamily: 'Cairo, sans-serif', direction: 'rtl' },
      });
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <h3 className="font-display text-xl text-coffee-700 mb-5">ملخص الطلب</h3>

      {/* Line Items */}
      <div className="space-y-3 font-arabic text-sm">
        <div className="flex justify-between text-coffee-600">
          <span>المنتجات ({items.length} عنصر)</span>
          <span className="font-medium">{formatPrice(total)}</span>
        </div>

        <div className="flex justify-between text-coffee-600">
          <span>رسوم التوصيل</span>
          <span className={DELIVERY_FEE === 0 ? 'text-green-600 font-medium' : 'font-medium'}>
            {DELIVERY_FEE === 0 ? 'مجاني 🎉' : formatPrice(DELIVERY_FEE)}
          </span>
        </div>

        {DELIVERY_FEE === 0 && (
          <p className="text-xs text-green-600 bg-green-50 px-3 py-1.5 rounded-lg">
            ✓ توصيل مجاني للطلبات فوق 200 ج.م
          </p>
        )}

        <div className="flex justify-between text-coffee-600">
          <span>ضريبة القيمة المضافة (14%)</span>
          <span className="font-medium">{formatPrice(TAX)}</span>
        </div>

        <hr className="border-beige-200 my-1" />

        <div className="flex justify-between text-coffee-800 font-semibold text-base">
          <span>الإجمالي</span>
          <span className="font-display text-lg text-coffee-600">{formatPrice(GRAND_TOTAL)}</span>
        </div>
      </div>

      {/* Promo Code */}
      <div className="mt-4 flex gap-2">
        <input
          type="text"
          placeholder="كود الخصم"
          className="flex-grow border border-beige-200 rounded-xl px-3 py-2 text-sm font-arabic text-coffee-800 placeholder-coffee-300 focus:outline-none focus:ring-2 focus:ring-coffee-300"
        />
        <button className="px-4 py-2 bg-beige-200 hover:bg-beige-300 text-coffee-700 text-sm font-arabic font-medium rounded-xl transition-colors">
          تطبيق
        </button>
      </div>

      {/* Checkout Button */}
      {showCheckoutBtn && (
        <button
          onClick={handleCheckout}
          disabled={items.length === 0}
          className="w-full mt-5 py-3.5 bg-coffee-500 hover:bg-coffee-600 disabled:bg-coffee-200 disabled:cursor-not-allowed text-white font-arabic font-semibold text-base rounded-xl transition-all duration-200 shadow-sm hover:shadow active:scale-98"
        >
          {items.length === 0 ? 'السلة فارغة' : `إتمام الطلب ← ${formatPrice(GRAND_TOTAL)}`}
        </button>
      )}

      {/* Continue Shopping */}
      <Link
        to="/menu"
        className="block text-center mt-3 text-sm text-coffee-400 hover:text-coffee-600 font-arabic transition-colors"
      >
        ← متابعة التسوق
      </Link>
    </div>
  );
};

export default CartSummary;
