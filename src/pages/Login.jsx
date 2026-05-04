import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import Input from '../components/common/Input';
import { isValidEmail } from '../utils/helpers';

// ===== Login Page =====

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const from      = location.state?.from?.pathname || '/';

  if (isAuthenticated) {
    navigate(from, { replace: true });
    return null;
  }

  const [form, setForm]       = useState({ email: '', password: '' });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.email)              errs.email    = 'البريد الإلكتروني مطلوب';
    else if (!isValidEmail(form.email)) errs.email = 'بريد إلكتروني غير صحيح';
    if (!form.password)           errs.password = 'كلمة المرور مطلوبة';
    else if (form.password.length < 6) errs.password = 'كلمة المرور ٦ أحرف على الأقل';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await login(form);
      navigate(from, { replace: true });
    } catch (err) {
      setErrors({ general: err.message || 'حدث خطأ، حاول مرة أخرى' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter min-h-screen flex">
      {/* Left Panel (decorative) */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80"
          alt="Cafe"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-coffee-900/60 to-coffee-900/80" />
        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-amber-cafe rounded-xl flex items-center justify-center text-xl">☕</div>
            <span className="font-display text-2xl">Brew <span className="text-amber-cafe">&</span> Bites</span>
          </div>
          <blockquote className="font-display text-3xl italic text-white/90 mb-4">
            "القهوة الجيدة تبدأ بحبوب جيدة، والصباح الجيد يبدأ بكوب من عندنا."
          </blockquote>
          <p className="text-coffee-300 font-arabic">— فريق Brew & Bites</p>
        </div>
      </div>

      {/* Right Panel (form) */}
      <div className="flex-1 flex items-center justify-center p-6 bg-beige-100">
        <div className="w-full max-w-md">
          {/* Logo (mobile) */}
          <Link to="/" className="flex items-center gap-2 justify-center mb-8 lg:hidden">
            <div className="w-9 h-9 bg-coffee-500 rounded-xl flex items-center justify-center text-white text-lg">☕</div>
            <span className="font-display text-2xl text-coffee-700">Brew & Bites</span>
          </Link>

          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h1 className="font-display text-2xl text-coffee-700 mb-1">مرحباً بعودتك 👋</h1>
            <p className="text-coffee-400 font-arabic text-sm mb-6">سجل دخولك لتتمتع بتجربة طلب أفضل</p>

            {/* Demo Hint */}
            <div className="bg-amber-cafe/10 border border-amber-cafe/20 rounded-xl p-3 mb-5">
              <p className="font-arabic text-xs text-coffee-600">
                <span className="font-semibold">للتجربة:</span> البريد: <code className="bg-white px-1 rounded">demo@cafe.com</code> — كلمة المرور: <code className="bg-white px-1 rounded">123456</code>
              </p>
            </div>

            {errors.general && (
              <div className="bg-red-50 border border-red-200 text-red-600 font-arabic text-sm px-4 py-3 rounded-xl mb-4">
                ⚠ {errors.general}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="البريد الإلكتروني"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="example@email.com"
                required
              />
              <Input
                label="كلمة المرور"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                error={errors.password}
                placeholder="••••••••"
                required
              />

              <div className="flex justify-end">
                <button type="button" className="text-xs text-coffee-400 hover:text-coffee-600 font-arabic transition-colors">
                  نسيت كلمة المرور؟
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-coffee-500 hover:bg-coffee-600 disabled:opacity-60 text-white font-arabic font-semibold text-base rounded-xl transition-all duration-200 flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    جاري تسجيل الدخول...
                  </>
                ) : 'تسجيل الدخول →'}
              </button>
            </form>

            <p className="text-center font-arabic text-sm text-coffee-500 mt-6">
              مش عندك حساب؟{' '}
              <Link to="/register" className="text-amber-cafe hover:text-orange-600 font-semibold transition-colors">
                سجل الآن
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
