import { Link } from 'react-router-dom';
import { getPopularProducts } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { getDeliveryTime } from '../utils/helpers';

// ===== Home Page =====

const features = [
  { icon: '🌿', title: 'مكونات طبيعية',   desc: 'نستخدم أجود المكونات الطازجة يومياً' },
  { icon: '⚡', title: 'توصيل سريع',       desc: `في خلال ${getDeliveryTime()} على أبواب بيتك` },
  { icon: '👨‍🍳', title: 'طهاة محترفون',    desc: 'فريق من أمهر الطهاة ذوي الخبرة' },
  { icon: '💳', title: 'دفع آمن',           desc: 'جميع طرق الدفع مقبولة وآمنة' },
];

const testimonials = [
  { name: 'محمد أحمد',   rating: 5, text: 'أفضل كافيه جربته! القهوة رائعة والخدمة ممتازة.',         avatar: 'MA' },
  { name: 'سارة عبدالله', rating: 5, text: 'البرجر الخاص ده بجد مش طبيعي، هعمله أوردر تاني بكره!', avatar: 'SA' },
  { name: 'كريم علي',    rating: 5, text: 'التيراميسو أحسن من أي مطعم إيطالي جربته.',               avatar: 'KA' },
];

const Home = () => {
  const popularProducts = getPopularProducts();

  return (
    <div className="page-enter">
      {/* ── Hero Section ─────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80"
            alt="Cafe background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-coffee-900/90 via-coffee-800/70 to-coffee-900/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-cafe/20 border border-amber-cafe/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-amber-cafe rounded-full animate-pulse" />
              <span className="text-amber-cafe font-arabic text-sm font-medium">نفتح من ٨ صباحاً حتى ١٢ منتصف الليل</span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl text-white leading-tight mb-6">
              أذواق لا<br />
              <span className="text-amber-cafe italic">تُنسى</span>
            </h1>

            <p className="text-coffee-200 font-arabic text-lg leading-relaxed mb-8 max-w-lg">
              مرحباً بك في Brew & Bites — حيث تلتقي أجود القهوة بأشهى الوجبات في أجواء دافئة تجعلك تعود دائماً.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/menu"
                className="px-8 py-3.5 bg-amber-cafe hover:bg-orange-500 text-white font-arabic font-semibold text-lg rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95"
              >
                استعرض القائمة →
              </Link>
              <a
                href="#about"
                className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-arabic font-medium text-lg rounded-xl transition-all duration-200 backdrop-blur-sm"
              >
                اعرف أكتر عنا
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12">
              {[
                { num: '5K+', label: 'عميل راضٍ' },
                { num: '50+', label: 'صنف لذيذ' },
                { num: '4.9', label: 'تقييم المطعم' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl text-amber-cafe font-bold">{stat.num}</p>
                  <p className="text-coffee-300 font-arabic text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="about">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="font-arabic font-semibold text-coffee-800 mb-1">{f.title}</h3>
              <p className="text-coffee-400 font-arabic text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Popular Products ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-10">
          <p className="text-amber-cafe font-arabic font-medium mb-2">⭐ المميزة</p>
          <h2 className="section-title">أكثر الأطباق طلبًا</h2>
          <p className="section-subtitle">اختيارات عملائنا المفضلة هذا الأسبوع</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-coffee-500 text-coffee-600 hover:bg-coffee-500 hover:text-white font-arabic font-medium text-base rounded-xl transition-all duration-200"
          >
            عرض القائمة كاملة →
          </Link>
        </div>
      </section>

      {/* ── Promo Banner ─────────────────────────────────────── */}
      <section className="bg-forest-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-amber-cafe font-arabic font-medium mb-2">عرض محدود الوقت ⏰</p>
              <h2 className="font-display text-3xl md:text-4xl text-white mb-3">
                توصيل مجاني على أي طلب
              </h2>
              <p className="text-beige-200 font-arabic">للطلبات التي تتجاوز 200 ج.م — يومياً حتى منتصف الليل!</p>
            </div>
            <Link
              to="/menu"
              className="flex-shrink-0 px-8 py-3.5 bg-amber-cafe hover:bg-orange-500 text-white font-arabic font-semibold text-lg rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              اطلب الآن
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-10">
          <h2 className="section-title">ماذا قال عملاؤنا؟</h2>
          <p className="section-subtitle">آراء حقيقية من زوار Brew & Bites</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-coffee-500 text-white flex items-center justify-center font-bold font-body text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-arabic font-semibold text-coffee-800">{t.name}</p>
                  <p className="text-amber-cafe text-sm">{'★'.repeat(t.rating)}</p>
                </div>
              </div>
              <p className="text-coffee-500 font-arabic text-sm leading-relaxed">"{t.text}"</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
