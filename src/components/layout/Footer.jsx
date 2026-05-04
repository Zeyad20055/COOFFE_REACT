import { Link } from 'react-router-dom';

// ===== Footer Component =====

const Footer = () => {
  return (
    <footer className="bg-coffee-800 text-beige-100 mt-20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-amber-cafe rounded-xl flex items-center justify-center text-white text-lg">
                ☕
              </div>
              <div>
                <span className="font-display text-xl text-white leading-none block">
                  Brew <span className="text-amber-cafe">&</span> Bites
                </span>
                <span className="text-xs text-coffee-300 font-arabic">كافيه ومطعم</span>
              </div>
            </div>
            <p className="text-coffee-300 font-arabic text-sm leading-relaxed">
              نقدم لك أشهى الوجبات وأجود المشروبات في أجواء دافئة مليئة بالحب والراحة.
            </p>
            <div className="flex items-center gap-1.5 mt-4 text-coffee-300">
              <span>📍</span>
              <span className="font-arabic text-sm">١٢ شارع التحرير، القاهرة</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              {[
                { to: '/',        label: 'الرئيسية' },
                { to: '/menu',    label: 'قائمة الطعام' },
                { to: '/cart',    label: 'سلة التسوق' },
                { to: '/profile', label: 'حسابي' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-coffee-300 hover:text-amber-cafe font-arabic text-sm transition-colors"
                  >
                    ← {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="font-display text-lg text-white mb-4">مواعيد العمل</h4>
            <ul className="space-y-2 font-arabic text-sm text-coffee-300">
              <li className="flex justify-between">
                <span>السبت – الخميس</span>
                <span className="text-amber-cafe">٨ص – ١٢م</span>
              </li>
              <li className="flex justify-between">
                <span>الجمعة</span>
                <span className="text-amber-cafe">٢م – ١٢م</span>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-coffee-700 rounded-xl">
              <p className="text-coffee-200 font-arabic text-sm">📞 للتواصل والحجز:</p>
              <a href="tel:+201012345678" className="text-amber-cafe font-medium text-lg">
                00000000000000
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-coffee-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-coffee-400 font-arabic text-xs">
            © {new Date().getFullYear()} Brew & Bites — جميع الحقوق محفوظة
          </p>
          <p className="text-coffee-500 font-arabic text-xs">
            صُنع بـ ❤️ في مصر
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
