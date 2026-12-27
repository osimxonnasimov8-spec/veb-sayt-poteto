import { createContext, useContext, useEffect, useState } from 'react';
import { getUsers, registerUser } from '../api/api';

const AuthContext = createContext(null);
const SESSION_KEY = 'snack_shop_session';
const USERS_KEY = 'snack_shop_users';
const ADMIN_AUTH_KEY = 'snack_shop_admin_auth';

const DEFAULT_ADMIN = {
  id: 'admin-root',
  name: 'Admin',
  email: 'admin@snack.uz',
  password: 'Admin#2026!',
  role: 'admin',
};

function readLocalUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readAdminAccount() {
  try {
    const raw = localStorage.getItem(ADMIN_AUTH_KEY);
    if (!raw) return DEFAULT_ADMIN;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_ADMIN,
      email: parsed.email || DEFAULT_ADMIN.email,
      password: parsed.password || DEFAULT_ADMIN.password,
      name: parsed.name || DEFAULT_ADMIN.name,
    };
  } catch {
    return DEFAULT_ADMIN;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [adminAccount, setAdminAccount] = useState(() => readAdminAccount());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {
      localStorage.removeItem(SESSION_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveSession = (account) => {
    const clean = {
      id: account.id,
      name: account.name || 'Foydalanuvchi',
      email: account.email,
      role: account.role === 'admin' ? 'admin' : 'user',
    };
    setUser(clean);
    localStorage.setItem(SESSION_KEY, JSON.stringify(clean));
    return clean;
  };

  const login = async (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    const currentAdmin = readAdminAccount();

    if (
      cleanEmail === currentAdmin.email.toLowerCase() &&
      cleanPassword === currentAdmin.password
    ) {
      return saveSession(currentAdmin);
    }

    const localUsers = readLocalUsers();
    const localFound = localUsers.find(
      (u) =>
        (u.email || '').toLowerCase() === cleanEmail &&
        String(u.password) === cleanPassword
    );
    if (localFound) {
      return saveSession(localFound);
    }

    try {
      const res = await getUsers();
      const list = Array.isArray(res.data) ? res.data : [];
      const apiFound = list.find(
        (u) =>
          (u.email || '').trim().toLowerCase() === cleanEmail &&
          String(u.password || '').trim() === cleanPassword
      );
      if (apiFound) {
        const isRootAdmin =
          (apiFound.email || '').toLowerCase() ===
          currentAdmin.email.toLowerCase();
        return saveSession({
          ...apiFound,
          role: isRootAdmin ? 'admin' : 'user',
        });
      }
    } catch {
      // MockAPI ulanmagan bo'lsa lokal bazadan tekshiradi
    }

    throw new Error("Akkaunt topilmadi! Avval ro'yxatdan o'ting.");
  };

  const updateAdminCredentials = ({ email, password, name }) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    const cleanName = (name || adminAccount.name || 'Admin').trim();

    if (!cleanEmail || cleanPassword.length < 6) {
      throw new Error("Email kiriting va parol kamida 6 belgidan iborat bo'lsin.");
    }

    const nextAdmin = {
      ...DEFAULT_ADMIN,
      name: cleanName,
      email: cleanEmail,
      password: cleanPassword,
    };

    localStorage.setItem(ADMIN_AUTH_KEY, JSON.stringify(nextAdmin));
    setAdminAccount(nextAdmin);

    if (user?.role === 'admin') {
      saveSession(nextAdmin);
    }
  };

  const register = async ({ name, email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    const cleanName = name.trim();
    const currentAdmin = readAdminAccount();

    if (cleanEmail === currentAdmin.email.toLowerCase()) {
      throw new Error("Bu email band. Boshqa email kiriting.");
    }

    const localUsers = readLocalUsers();
    const exists = localUsers.some(
      (u) => (u.email || '').toLowerCase() === cleanEmail
    );
    if (exists) {
      throw new Error("Bu email bilan akkaunt allaqachon bor. Kirishni bosing.");
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      password: cleanPassword,
      role: 'user',
    };

    try {
      const res = await registerUser(newUser);
      const saved = { ...(res.data || newUser), role: 'user' };
      writeLocalUsers([...localUsers, saved]);
      return saved;
    } catch {
      writeLocalUsers([...localUsers, newUser]);
      return newUser;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        adminAccount,
        isAdmin: user?.role === 'admin',
        loading,
        login,
        register,
        logout,
        updateAdminCredentials,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);