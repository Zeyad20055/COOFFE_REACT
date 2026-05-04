import { useAuthContext } from '../context/AuthContext';

// ===== useAuth Hook =====
// Wrapper around AuthContext for cleaner imports
const useAuth = () => {
  return useAuthContext();
};

export default useAuth;
