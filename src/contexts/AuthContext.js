import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, register as apiRegister, getProfile as apiGetProfile } from '../api/adapter';

const AuthContext = createContext();

const DEMO_SESSION_KEY = "demo_session_user";

function readDemoSession() {
  try {
    const raw = sessionStorage.getItem(DEMO_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeDemoSession(user) {
  try {
    sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user));
  } catch {}
}

function clearDemoSession() {
  try {
    sessionStorage.removeItem(DEMO_SESSION_KEY);
  } catch {}
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Проверка авторизации при загрузке
  useEffect(() => {
    const checkAuth = async () => {
      try {
        /**
         * Production: cookie-based session (httpOnly cookies).
         * If backend session exists, /me returns current user.
         */
        const response = await apiGetProfile();
        if (response?.success && response.user) {
          setUser(response.user);
          return;
        }

        // Demo fallback: keep minimal session in sessionStorage (no JWT)
        const demoUser = readDemoSession();
        if (demoUser) setUser(demoUser);
      } catch (err) {
        console.error('Auth check failed:', err);
        clearDemoSession();
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Регистрация
  const register = async (userData) => {
    try {
      setError(null);
      const response = await apiRegister(userData);
      if (response.success) {
        const user = response.user || {
          id: userData.email,
          email: userData.email,
          role: userData.role?.toUpperCase() || 'CLIENT',
        };
        setUser(user);
        // Demo-compatible session storage (no tokens)
        writeDemoSession(user);
        return { user };
      } else {
        throw new Error(response.error || 'Ошибка регистрации');
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Логин
  const login = async (email, password) => {
    try {
      setError(null);
      
      // Определяем роль по email
      let role = 'client';
      if (email.includes('chef') || email.includes('cook')) {
        role = 'chef';
      } else if (email.includes('admin')) {
        role = 'admin';
      }
      
      const response = await apiLogin(email, password, role);
      
      if (response.success) {
        const user = response.user || {
          id: response.chefId || response.clientId || email,
          email: email,
          role: response.role?.toUpperCase() || role.toUpperCase(),
        };

        setUser(user);
        // Demo-compatible session storage (no tokens)
        writeDemoSession(user);
        return { user };
      } else {
        throw new Error(response.error || 'Ошибка входа');
      }
    } catch (err) {
      const errorMessage = err.message || 'Произошла ошибка при входе в систему';
      setError(errorMessage);
      console.error('Login error:', err);
      throw new Error(errorMessage);
    }
  };

  // Логаут
  const logout = () => {
    clearDemoSession();
    setUser(null);
    setError(null);
  };

  // Обновление профиля
  const updateProfile = async (profileData) => {
    try {
      setError(null);
      const response = await apiGetProfile();
      if (response.success) {
        setUser(response.user);
        return response.user;
      } else {
        throw new Error(response.error || 'Ошибка обновления профиля');
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    isClient: user?.role === 'CLIENT',
    isChef: user?.role === 'CHEF',
    isAdmin: user?.role === 'ADMIN',
    register,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

