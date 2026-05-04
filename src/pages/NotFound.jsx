import { Link } from 'react-router-dom';

// ===== 404 NotFound Page =====

const NotFound = () => {
  return (
    <div className="page-enter min-h-screen flex flex-col items-center justify-center px-4 text-center pt-20">
      {/* Big coffee cup illustration */}
      <div className="relative mb-8">
        <div className="text-[8rem] leading-none select-none">☕</div>
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-sm font-bold w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
          404
        </div>
      </div>

      <h1 className="font-display text-4xl md:text-5xl text-coffee-700 mb-3">
        أوه لا!
      </h1>

      <p className="text-coffee-500 font-arabic text-lg mb-2">
        الصفحة اللي بتدور عليها مش موجودة
      </p>

      <p className="text-coffee-300 font-arabic text-sm mb-10 max-w-md">
        ربما تم نقل الصفحة أو حذفها أو كتبت الرابط غلط. عودة للرئيسية وابدأ من هناك.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="px-8 py-3.5 bg-coffee-500 hover:bg-coffee-600 text-white font-arabic font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
        >
          ← الصفحة الرئيسية
        </Link>
        <Link
          to="/menu"
          className="px-8 py-3.5 border-2 border-coffee-300 text-coffee-600 hover:bg-coffee-50 font-arabic font-medium rounded-xl transition-all duration-200"
        >
          استعرض القائمة
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
