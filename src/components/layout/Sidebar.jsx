import { Link, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

// ===== Sidebar Component =====
// Used on Profile and Admin pages

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const menuItems = [
    { to: '/profile',  icon: '👤', label: 'بياناتي' },
    { to: '/cart',     icon: '🛒', label: 'سلتي' },
    { to: '/menu',     icon: '🍽️', label: 'القائمة' },
  ];

  return (
    <aside className="w-64 bg-white rounded-2xl shadow-sm p-4 h-fit">
      {/* User Info */}
      {user && (
        <div className="flex flex-col items-center text-center p-4 mb-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 rounded-2xl border-4 border-beige-200 mb-3"
          />
          <p className="font-arabic font-semibold text-coffee-800">{user.name}</p>
          <p className="text-xs text-coffee-400 font-body">{user.email}</p>
        </div>
      )}

      <hr className="border-beige-200 mb-4" />

      {/* Nav */}
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl font-arabic text-sm font-medium transition-all duration-200
              ${location.pathname === item.to
                ? 'bg-coffee-500 text-white shadow-sm'
                : 'text-coffee-600 hover:bg-beige-100'
              }
            `}
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <hr className="border-beige-200 my-4" />

      <button
        onClick={logout}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-arabic text-sm font-medium text-red-500 hover:bg-red-50 transition-all duration-200"
      >
        <span>🚪</span> تسجيل الخروج
      </button>
    </aside>
  );
};

export default Sidebar;
