import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Input from '../components/common/Input';
import { isValidEmail, isValidPhone } from '../utils/helpers';

// ===== Register Page =====

const Register = () => {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    navigate('/', { replace: true });
    return null;
  }

  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
  });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())                  errs.name            = 'الاسم مطلوب';
    if (!form.email)                         errs.email           = 'البريد الإلكتروني مطلوب';
    else if (!isValidEmail(form.email))      errs.email           = 'بريد إلكتروني غير صحيح';
    if (form.phone && !isValidPhone(form.phone)) errs.phone       = 'رقم هاتف مصري غير صحيح';
    if (!form.password)                      errs.password        = 'كلمة المرور مطلوبة';
    else if (form.password.length < 6)       errs.password        = 'كلمة المرور ٦ أحرف على الأقل';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'كلمتا المرور غير متطابقتين';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setErrors({ general: err.message || 'حدث خطأ، حاول مرة أخرى' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200&q=80"
          alt="Coffee"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-700/60 to-forest-700/80" />
        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <h2 className="font-display text-4xl mb-4">انضم لعائلة<br /><span className="text-amber-cafe">Brew & Bites</span></h2>
          <p className="text-beige-200 font-arabic leading-relaxed">
            أنشئ حسابك الآن واستمتع بتجربة طلب سلسة، تتبع طلباتك، وعروض حصرية للأعضاء.
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-beige-100 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          <Link to="/" className="flex items-center gap-2 justify-center mb-8 lg:hidden">
            <div className="w-9 h-9 bg-coffee-500 rounded-xl flex items-center justify-center text-white text-lg">☕</div>
            <span className="font-display text-2xl text-coffee-700">Brew & Bites</span>
          </Link>

          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h1 className="font-display text-2xl text-coffee-700 mb-1">إنشاء حساب جديد 🎉</h1>
            <p className="text-coffee-400 font-arabic text-sm mb-6">سجل معانا وابدأ رحلتك الشهية</p>

            {errors.general && (
              <div className="bg-red-50 border border-red-200 text-red-600 font-arabic text-sm px-4 py-3 rounded-xl mb-4">
                ⚠ {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input label="الاسم كاملاً" name="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="محمد أحمد علي" required />
              <Input label="البريد الإلكتروني" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="example@email.com" required />
              <Input label="رقم الهاتف (اختياري)" name="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} placeholder="01012345678" />
              <Input label="كلمة المرور" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} placeholder="٦ أحرف على الأقل" required />
              <Input label="تأكيد كلمة المرور" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} placeholder="أعد كتابة كلمة المرور" required />

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3.5 bg-coffee-500 hover:bg-coffee-600 disabled:opacity-60 text-white font-arabic font-semibold text-base rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    جاري إنشاء الحساب...
                  </>
                ) : 'إنشاء الحساب →'}
              </button>
            </form>

            <p className="text-center font-arabic text-sm text-coffee-500 mt-6">
              عندك حساب بالفعل؟{' '}
              <Link to="/login" className="text-amber-cafe hover:text-orange-600 font-semibold transition-colors">
                سجل الدخول
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
