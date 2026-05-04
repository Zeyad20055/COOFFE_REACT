import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';
import Sidebar from '../components/layout/Sidebar';
import Input from '../components/common/Input';
import { formatPrice } from '../utils/helpers';

// ===== Profile Page =====

const Profile = () => {
  const { user, isAuthenticated, updateProfile } = useAuth();
  const { items, total, itemCount } = useCart();

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name:  user?.name  || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [saved, setSaved] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="page-enter min-h-screen pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl text-coffee-700 mb-8">حسابي</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <div className="flex-1 space-y-6">

            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: 'المنتجات في السلة', value: itemCount,          icon: '🛒' },
                { label: 'إجمالي السلة',       value: formatPrice(total), icon: '💰' },
                { label: 'طلبات سابقة',        value: '٠',               icon: '📦' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm text-center">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <p className="font-display text-xl text-coffee-700 font-semibold">{stat.value}</p>
                  <p className="text-coffee-400 font-arabic text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Profile Info */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl text-coffee-700">البيانات الشخصية</h2>
                {!editing ? (
                  <button
                    onClick={() => setEditing(true)}
                    className="text-sm font-arabic text-coffee-500 hover:text-coffee-700 border border-coffee-200 hover:border-coffee-400 px-4 py-1.5 rounded-lg transition-all"
                  >
                    ✏️ تعديل
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditing(false)}
                      className="text-sm font-arabic text-coffee-400 hover:text-coffee-600 px-3 py-1.5 rounded-lg transition-all"
                    >
                      إلغاء
                    </button>
                    <button
                      onClick={handleSave}
                      className="text-sm font-arabic text-white bg-coffee-500 hover:bg-coffee-600 px-4 py-1.5 rounded-lg transition-all"
                    >
                      💾 حفظ
                    </button>
                  </div>
                )}
              </div>

              {saved && (
                <div className="bg-green-50 border border-green-200 text-green-700 font-arabic text-sm px-4 py-2.5 rounded-xl mb-4">
                  ✓ تم حفظ التغييرات بنجاح
                </div>
              )}

              {/* Avatar */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-16 h-16 rounded-2xl border-4 border-beige-200 object-cover"
                />
                <div>
                  <p className="font-arabic font-semibold text-coffee-800 text-lg">{user.name}</p>
                  <p className="text-coffee-400 font-body text-sm">{user.email}</p>
                </div>
              </div>

              {editing ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="الاسم"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                  />
                  <Input
                    label="البريد الإلكتروني"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                  <Input
                    label="رقم الهاتف"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="01012345678"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'الاسم',              value: user.name  },
                    { label: 'البريد الإلكتروني',  value: user.email },
                    { label: 'رقم الهاتف',         value: user.phone || 'لم يُضف بعد' },
                    { label: 'العضوية',             value: 'عضو عادي' },
                  ].map((field) => (
                    <div key={field.label} className="bg-beige-100 rounded-xl p-4">
                      <p className="text-coffee-400 font-arabic text-xs mb-1">{field.label}</p>
                      <p className="text-coffee-800 font-arabic font-medium">{field.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Preview */}
            {items.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="font-display text-xl text-coffee-700 mb-4">سلتك الحالية</h2>
                <div className="space-y-3">
                  {items.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-grow">
                        <p className="font-arabic text-coffee-800 text-sm font-medium">{item.name}</p>
                        <p className="text-coffee-400 font-arabic text-xs">× {item.quantity}</p>
                      </div>
                      <span className="font-display text-coffee-700 text-sm">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  {items.length > 3 && (
                    <p className="text-coffee-400 font-arabic text-xs text-center">
                      +{items.length - 3} منتجات أخرى
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
