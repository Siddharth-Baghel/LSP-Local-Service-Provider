import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { DEMO_USERS } from '../data/initialState';
import { getStoredCollection, saveStoredCollection } from '../services/api';
import { generateId } from '../utils/formatters';

const AuthContext = createContext(null);

const USERS_KEY = 'users';
const SESSION_KEY = 'session_user';

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const stored = getStoredCollection(USERS_KEY, null);
    if (stored && Array.isArray(stored) && stored.length > 0) return stored;
    saveStoredCollection(USERS_KEY, DEMO_USERS);
    return DEMO_USERS;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    return getStoredCollection(SESSION_KEY, null);
  });

  const persistUsers = useCallback((nextUsers) => {
    setUsers(nextUsers);
    saveStoredCollection(USERS_KEY, nextUsers);
  }, []);

  const persistSession = useCallback((user) => {
    setCurrentUser(user);
    saveStoredCollection(SESSION_KEY, user);
  }, []);

  const login = useCallback(
    (email, password) => {
      const normalized = String(email || '').trim().toLowerCase();
      const matched = users.find((u) => u.email.toLowerCase() === normalized);
      if (!matched) {
        return { ok: false, error: 'No account found with this email address.' };
      }
      if (matched.password !== password) {
        return { ok: false, error: 'Incorrect password. Please try again.' };
      }
      const { password: _, ...safeUser } = matched;
      const sessionObj = {
        ...safeUser,
        // Placeholder token field matching future Spring Boot JWT response shape
        token: `demo-jwt-${safeUser.id}`,
      };
      persistSession(sessionObj);
      return { ok: true, user: sessionObj };
    },
    [users, persistSession]
  );

  const loginAsDemo = useCallback(
    (role) => {
      const demo = users.find((u) => u.role === role) || DEMO_USERS.find((u) => u.role === role);
      if (!demo) return { ok: false, error: 'Demo account unavailable.' };
      const { password: _, ...safeUser } = demo;
      const sessionObj = { ...safeUser, token: `demo-jwt-${safeUser.id}` };
      persistSession(sessionObj);
      return { ok: true, user: sessionObj };
    },
    [users, persistSession]
  );

  const registerCustomer = useCallback(
    ({ name, email, phone, password, city = 'Bhopal', area = 'Arera Colony' }) => {
      const normalized = String(email || '').trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === normalized)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const newUser = {
        id: generateId('usr'),
        role: 'customer',
        name: name.trim(),
        email: normalized,
        password,
        phone: (phone || '').trim(),
        city,
        area,
        memberSince: new Date().toISOString().slice(0, 10),
      };
      persistUsers([...users, newUser]);
      const { password: _, ...safeUser } = newUser;
      const sessionObj = { ...safeUser, token: `demo-jwt-${safeUser.id}` };
      persistSession(sessionObj);
      return { ok: true, user: sessionObj };
    },
    [users, persistUsers, persistSession]
  );

  const registerProfessional = useCallback(
    ({ name, email, phone, password, category, title, city = 'Bhopal', area = 'MP Nagar', experience = 1 }) => {
      const normalized = String(email || '').trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === normalized)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const proId = generateId('pro');
      const newUser = {
        id: generateId('usr'),
        role: 'professional',
        professionalId: proId,
        name: name.trim(),
        email: normalized,
        password,
        phone: (phone || '').trim(),
        city,
        area,
        title: title.trim(),
        category,
        experience: Number(experience) || 1,
        memberSince: new Date().toISOString().slice(0, 10),
      };
      persistUsers([...users, newUser]);
      const { password: _, ...safeUser } = newUser;
      const sessionObj = { ...safeUser, token: `demo-jwt-${safeUser.id}` };
      persistSession(sessionObj);
      return { ok: true, user: sessionObj, professionalId: proId };
    },
    [users, persistUsers, persistSession]
  );

  const updateCurrentUser = useCallback(
    (updates) => {
      if (!currentUser) return;
      const updatedSession = { ...currentUser, ...updates };
      persistSession(updatedSession);
      const nextUsers = users.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u));
      persistUsers(nextUsers);
    },
    [currentUser, users, persistSession, persistUsers]
  );

  const resetPassword = useCallback(
    (email, newPassword) => {
      const normalized = String(email || '').trim().toLowerCase();
      const idx = users.findIndex((u) => u.email.toLowerCase() === normalized);
      if (idx === -1) {
        return { ok: false, error: 'No account found with this email address.' };
      }
      const nextUsers = users.map((u, i) => (i === idx ? { ...u, password: newPassword } : u));
      persistUsers(nextUsers);
      return { ok: true };
    },
    [users, persistUsers]
  );

  const logout = useCallback(() => {
    persistSession(null);
  }, [persistSession]);

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      role: currentUser?.role || null,
      login,
      loginAsDemo,
      registerCustomer,
      registerProfessional,
      updateCurrentUser,
      resetPassword,
      logout,
    }),
    [
      currentUser,
      login,
      loginAsDemo,
      registerCustomer,
      registerProfessional,
      updateCurrentUser,
      resetPassword,
      logout,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
