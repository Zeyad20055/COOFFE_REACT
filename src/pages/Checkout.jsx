import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useCart from '../hooks/useCart';
import useAuth from '../hooks/useAuth';
import Input from '../components/common/Input';
import { formatPrice } from '../utils/helpers';
import toast from 'react-hot-toast';

// ===== Checkout Page =====

const DELIVERY_METHODS = [
  { id: 'delivery', icon: '🚴', label: 'توصيل للمنزل', time: '25–45 دقيقة', price: 25 },
  { id: 'pickup',   icon: '🏪', label: 'استلام من الفرع', time: '15–20 دقيقة', price: 0 },
];

const PAYMENT_METHODS = [
  { id: 'cash',     icon: '💵', label: 'كاش عند الاستلام' },
  { id: 'card',     icon: '💳', label: 'بطاقة بنكية'      },
  { id: 'vodafone', icon: '📱', label: 'فودافون كاش'      },
];

const Checkout = () => {
  const { items, total, clearCart }  = useCart();
  const { user }                     = useAuth();
  const navigate                     = useNavigate();

  const [step,           setStep]           = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState('delivery');
  const [paymentMethod,  setPaymentMethod]  = useState('cash');
  const [loading,        setLoading]        = useState(false);

  const [form, setForm] = useState({
    name:    user?.name  || '',
    phone:   user?.phone || '',
    address: '',
    city:    'القاهرة',
    notes:   '',
  });

  const [errors, setErrors] = useState({});

  const DELIVERY_FEE = deliveryMethod === 'delivery' ? (total >= 200 ? 0 : 25) : 0;
  const TAX          = Math.round(total * 0.14);
  const GRAND_TOTAL  = total + DELIVERY_FEE + TAX;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())    errs.name    = 'الاسم مطلوب';
    if (!form.phone.trim())   errs.phone   = 'رقم الهاتف مطلوب';
    if (deliveryMethod === 'delivery' && !form.address.trim()) {
      errs.address = 'العنوان مطلوب للتوصيل';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;

    setLoading(true);

    // ── MOCK: replace with ordersAPI.create({...}) ──
    await new Promise((r) => setTimeout(r, 1500));

    clearCart();
    setLoading(false);

    toast.success('تم تأكيد طلبك! 🎉 سيصلك قريباً', {
      duration: 5000,
      style: { fontFamily: 'Cairo, sans-serif', direction: 'rtl' },
    });

    navigate('/');
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="page-enter min-h-screen pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <h1 className="font-display text-3xl text-coffee-700 mb-8">إتمام الطلب</h1>

        {/* Progress Steps */}
        <div className="flex items-center mb-10">
          {[
            { n: 1, label: 'التوصيل' },
            { n: 2, label: 'الدفع'   },
            { n: 3, label: 'المراجعة'},
          ].map(({ n, label }, i) => (
            <div key={n} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  step > n  ? 'bg-green-500 text-white' :
                  step === n ? 'bg-coffee-500 text-white ring-4 ring-coffee-200' :
                               'bg-beige-200 text-coffee-400'
                }`}>
                  {step > n ? '✓' : n}
                </div>
                <span className="font-arabic text-xs text-coffee-500 mt-1">{label}</span>
              </div>
              {i < 2 && (
                <div className={`flex-1 h-0.5 mx-2 mt-[-12px] transition-colors ${step > n ? 'bg-green-500' : 'bg-beige-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">

            {/* Step 1: Delivery */}
            {step === 1 && (
              <div className="bg-white rounded-2xl shadow-sm p-6 animate-slide-up">
                <h2 className="font-display text-xl text-coffee-700 mb-6">معلومات التوصيل</h2>

                {/* Delivery Method */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {DELIVERY_METHODS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setDeliveryMethod(m.id)}
                      className={`p-4 rounded-xl border-2 text-right transition-all ${
                        deliveryMethod === m.id
                          ? 'border-coffee-500 bg-coffee-50'
                          : 'border-beige-200 hover:border-coffee-200'
                      }`}
                    >
                      <div className="text-2xl mb-1">{m.icon}</div>
                      <p className="font-arabic font-semibold text-coffee-800 text-sm">{m.label}</p>
                      <p className="text-coffee-400 font-arabic text-xs">{m.time}</p>
                      <p className="text-green-600 font-arabic text-xs font-medium mt-1">
                        {m.price === 0 ? 'مجاني' : `+${m.price} ج.م`}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="الاسم" name="name"  value={form.name}  onChange={handleChange} error={errors.name}  required />
                  <Input label="رقم الهاتف" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} required />
                </div>

                {deliveryMethod === 'delivery' && (
                  <div className="mt-4 space-y-4">
                    <Input label="العنوان بالتفصيل" name="address" value={form.address} onChange={handleChange} error={errors.address} placeholder="الشارع، رقم العقار، الدور" required />
                    <Input label="المدينة" name="city" value={form.city} onChange={handleChange} />
                  </div>
                )}

                <div className="mt-4">
                  <label className="block text-sm font-medium text-coffee-700 mb-1.5 font-arabic">
                    ملاحظات إضافية
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="أي تعليمات خاصة للطاهي أو موصل الطلب..."
                    className="w-full border border-coffee-200 rounded-xl px-4 py-3 font-arabic text-coffee-800 placeholder-coffee-300 focus:outline-none focus:ring-2 focus:ring-coffee-400 resize-none"
                  />
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="mt-6 w-full py-3.5 bg-coffee-500 hover:bg-coffee-600 text-white font-arabic font-semibold text-base rounded-xl transition-all"
                >
                  التالي: طريقة الدفع →
                </button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="bg-white rounded-2xl shadow-sm p-6 animate-slide-up">
                <h2 className="font-display text-xl text-coffee-700 mb-6">طريقة الدفع</h2>

                <div className="space-y-3">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-right transition-all ${
                        paymentMethod === m.id
                          ? 'border-coffee-500 bg-coffee-50'
                          : 'border-beige-200 hover:border-coffee-200'
                      }`}
                    >
                      <div className="text-2xl">{m.icon}</div>
                      <span className="font-arabic font-semibold text-coffee-800">{m.label}</span>
                      {paymentMethod === m.id && (
                        <span className="ml-auto text-coffee-500">✓</span>
                      )}
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="mt-4 p-4 bg-beige-100 rounded-xl">
                    <p className="font-arabic text-coffee-500 text-sm text-center">
                      💳 ستتم إضافة بوابة الدفع الإلكتروني قريباً
                    </p>
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 border-2 border-coffee-200 text-coffee-600 font-arabic font-medium rounded-xl hover:bg-coffee-50 transition-all"
                  >
                    ← رجوع
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 py-3 bg-coffee-500 hover:bg-coffee-600 text-white font-arabic font-semibold rounded-xl transition-all"
                  >
                    التالي: مراجعة الطلب →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <div className="bg-white rounded-2xl shadow-sm p-6 animate-slide-up">
                <h2 className="font-display text-xl text-coffee-700 mb-6">مراجعة الطلب</h2>

                {/* Order Items */}
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-grow font-arabic">
                        <p className="text-coffee-800 font-medium text-sm">{item.name}</p>
                        <p className="text-coffee-400 text-xs">× {item.quantity}</p>
                      </div>
                      <span className="font-display text-coffee-700 text-sm font-semibold">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Delivery Info Summary */}
                <div className="bg-beige-100 rounded-xl p-4 mb-6 font-arabic text-sm space-y-1">
                  <p><span className="text-coffee-500">الاسم:</span> <span className="text-coffee-800 font-medium">{form.name}</span></p>
                  <p><span className="text-coffee-500">الهاتف:</span> <span className="text-coffee-800 font-medium">{form.phone}</span></p>
                  {deliveryMethod === 'delivery' && (
                    <p><span className="text-coffee-500">العنوان:</span> <span className="text-coffee-800 font-medium">{form.address}, {form.city}</span></p>
                  )}
                  <p><span className="text-coffee-500">طريقة الاستلام:</span> <span className="text-coffee-800 font-medium">{DELIVERY_METHODS.find(m => m.id === deliveryMethod)?.label}</span></p>
                  <p><span className="text-coffee-500">طريقة الدفع:</span> <span className="text-coffee-800 font-medium">{PAYMENT_METHODS.find(m => m.id === paymentMethod)?.label}</span></p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 border-2 border-coffee-200 text-coffee-600 font-arabic font-medium rounded-xl hover:bg-coffee-50 transition-all"
                  >
                    ← رجوع
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="flex-1 py-3 bg-amber-cafe hover:bg-orange-500 disabled:opacity-60 text-white font-arabic font-semibold text-base rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        جاري تأكيد الطلب...
                      </>
                    ) : (
                      `✓ تأكيد الطلب — ${formatPrice(GRAND_TOTAL)}`
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-5 sticky top-24">
              <h3 className="font-display text-lg text-coffee-700 mb-4">ملخص الطلب</h3>
              <div className="space-y-2.5 font-arabic text-sm">
                <div className="flex justify-between text-coffee-500">
                  <span>المنتجات</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-coffee-500">
                  <span>التوصيل</span>
                  <span className={DELIVERY_FEE === 0 ? 'text-green-600' : ''}>
                    {DELIVERY_FEE === 0 ? 'مجاني' : formatPrice(DELIVERY_FEE)}
                  </span>
                </div>
                <div className="flex justify-between text-coffee-500">
                  <span>ضريبة (14%)</span>
                  <span>{formatPrice(TAX)}</span>
                </div>
                <hr className="border-beige-200" />
                <div className="flex justify-between text-coffee-800 font-bold text-base">
                  <span>الإجمالي</span>
                  <span className="text-coffee-600 font-display">{formatPrice(GRAND_TOTAL)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
