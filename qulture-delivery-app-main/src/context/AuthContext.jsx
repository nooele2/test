import { createContext, useContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';
import { getProfile } from '../services/userService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, check if user is already logged in
  useEffect(() => {
    const initAuth = async () => {
      if (authService.isAuthenticated()) {
        try {
          // GET /api/user/profile returns the full object at the top level
          const { data } = await getProfile();
          setUser(data);
        } catch {
          // Token invalid — clear it
          authService.clearTokens();
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = async (email, password) => {
    const { data } = await authService.login(email, password);
    authService.storeTokens(data.access_token, data.refresh_token);
    // Login returns slim shape under data.user; fetch full profile to get
    // language + dietary_preferences before the app renders
    const { data: profile } = await getProfile();
    setUser(profile);
    return data;
  };

  const loginWithGoogle = async (googleIdToken) => {
    const { data } = await authService.googleAuth(googleIdToken);
    authService.storeTokens(data.access_token, data.refresh_token);
    const { data: profile } = await getProfile();
    setUser(profile);
    return data;
  };

  const signup = async (userData) => {
    const { data } = await authService.signUp(userData);
    return data;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // Even if server logout fails, clear local state
    }
    authService.clearTokens();
    setUser(null);
  };

  const value = {
    user,
    setUser,
    loading,
    login,
    loginWithGoogle,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
