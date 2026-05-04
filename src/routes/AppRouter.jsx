import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

// Pages
import Home           from '../pages/Home';
import Menu           from '../pages/Menu';
import ProductDetails from '../pages/ProductDetails';
import Cart           from '../pages/Cart';
import Checkout       from '../pages/Checkout';
import Login          from '../pages/Login';
import Register       from '../pages/Register';
import Profile        from '../pages/Profile';
import NotFound       from '../pages/NotFound';

// ===== Protected Route Wrapper =====
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) return null; // Wait for auth check

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

// ===== Guest Route (redirect if already logged in) =====
const GuestRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null;

  return isAuthenticated ? <Navigate to="/" replace /> : children;
};

// ===== AppRouter =====
const AppRouter = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/"            element={<Home />} />
      <Route path="/menu"        element={<Menu />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart"        element={<Cart />} />

      {/* Guest only */}
      <Route path="/login"    element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

      {/* Protected */}
      <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
      <Route path="/profile"  element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRouter;
