import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import useAuth from '../../hooks/useAuth';

// ===== Navbar Component =====

const Navbar = () => {
  const [scrolled,      setScrolled]     = useState(false);
  const [mobileOpen,    setMobileOpen]   = useState(false);
  const [profileOpen,   setProfileOpen]  = useState(false);
  const { itemCount }  = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate       = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { to: '/',       label: 'الرئيسية' },
    { to: '/menu',   label: 'القائمة'  },
  ];

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    navigate('/');
  };

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-40 transition-all duration-300
      ${scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
        : 'bg-transparent py-4'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-coffee-500 rounded-xl flex items-center justify-center text-white text-lg group-hover:bg-coffee-600 transition-colors">
              ☕
            </div>
            <div>
              <span className="font-display text-xl text-coffee-700 group-hover:text-coffee-500 transition-colors leading-none block">
                Brew <span className="text-amber-cafe">&</span> Bites
              </span>
              <span className="text-xs text-coffee-400 font-arabic leading-none">كافيه ومطعم</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `
                  px-4 py-2 rounded-lg font-arabic text-sm font-medium transition-all duration-200
                  ${isActive
                    ? 'bg-coffee-100 text-coffee-700'
                    : 'text-coffee-600 hover:bg-coffee-50 hover:text-coffee-700'
                  }
                `}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-xl hover:bg-coffee-50 text-coffee-600 hover:text-coffee-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m1.6 8L5 3H3m4 10a2 2 0 100 4 2 2 0 000-4zm10 0a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-amber-cafe text-white text-xs font-bold rounded-full flex items-center justify-center px-1 animate-bounce-soft">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 p-1 rounded-xl hover:bg-coffee-50 transition-colors"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-lg object-cover border-2 border-coffee-200"
                  />
                  <span className="hidden sm:block text-sm font-arabic text-coffee-700 font-medium">
                    {user.name.split(' ')[0]}
                  </span>
                  <svg className={`w-4 h-4 text-coffee-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {profileOpen && (
                  <div className="absolute left-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-beige-200 py-1 z-50">
                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm font-arabic text-coffee-700 hover:bg-beige-100 transition-colors"
                    >
                      <span>👤</span> الملف الشخصي
                    </Link>
                    <hr className="my-1 border-beige-200" />
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-arabic text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <span>🚪</span> تسجيل الخروج
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-coffee-500 hover:bg-coffee-600 text-white text-sm font-arabic font-medium rounded-xl transition-all duration-200 shadow-sm hover:shadow"
              >
                <span>تسجيل الدخول</span>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-coffee-50 text-coffee-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-3 pb-3 border-t border-coffee-100 pt-3 animate-slide-up">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `
                  block px-4 py-3 rounded-lg font-arabic font-medium transition-colors
                  ${isActive ? 'bg-coffee-100 text-coffee-700' : 'text-coffee-600 hover:bg-coffee-50'}
                `}
              >
                {link.label}
              </NavLink>
            ))}
            {!isAuthenticated && (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block mt-2 px-4 py-3 bg-coffee-500 text-white font-arabic font-medium rounded-lg text-center"
              >
                تسجيل الدخول
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
