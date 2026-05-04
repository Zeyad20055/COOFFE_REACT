import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

// ===== Context =====
const AuthContext = createContext(null);

// ===== Provider =====
export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('user');
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch {
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (credentials) => {
    // ── MOCK: replace with authAPI.login(credentials) ──
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.email === 'demo@cafe.com' && credentials.password === '123456') {
          const userData = {
            id:     'usr_001',
            name:   'زياد حمدي',
            email:  credentials.email,
            phone:  '01012345678',
            avatar: `https://ui-avatars.com/api/?name=Zeyad+Hamdy&background=6F4E37&color=fff`,
            token:  'mock_jwt_token_here',
          };
          localStorage.setItem('user', JSON.stringify(userData));
          localStorage.setItem('token', userData.token);
          setUser(userData);
          toast.success('مرحبًا بعودتك! 👋', {
            style: { fontFamily: 'Cairo, sans-serif', direction: 'rtl' },
          });
          resolve(userData);
        } else {
          reject(new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة'));
        }
      }, 800);
    });
  };

  const register = async (userData) => {
    // ── MOCK: replace with authAPI.register(userData) ──
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = {
          id:     `usr_${Date.now()}`,
          name:   userData.name,
          email:  userData.email,
          phone:  userData.phone || '',
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=6F4E37&color=fff`,
          token:  'mock_jwt_token_new_user',
        };
        localStorage.setItem('user', JSON.stringify(newUser));
        localStorage.setItem('token', newUser.token);
        setUser(newUser);
        toast.success('تم إنشاء الحساب بنجاح! 🎉', {
          style: { fontFamily: 'Cairo, sans-serif', direction: 'rtl' },
        });
        resolve(newUser);
      }, 800);
    });
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    toast('تم تسجيل الخروج', {
      icon: '👋',
      style: { fontFamily: 'Cairo, sans-serif', direction: 'rtl' },
    });
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    localStorage.setItem('user', JSON.stringify(updated));
    setUser(updated);
    toast.success('تم تحديث البيانات بنجاح', {
      style: { fontFamily: 'Cairo, sans-serif', direction: 'rtl' },
    });
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used inside AuthProvider');
  return ctx;
};

export default AuthContext;
