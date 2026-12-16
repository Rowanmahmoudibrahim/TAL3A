"use client";

import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // loading = true لحد ما نقرا من localStorage (عشان مايحصلش redirect غلط)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(readJSON("currentUser", null));
    setLoading(false);
  }, []);

  const saveSession = (u) => {
    // مبنخزنش الباسورد في الجلسة
    const { password, ...safeUser } = u;
    localStorage.setItem("currentUser", JSON.stringify(safeUser));
    setUser(safeUser);
  };

  const register = ({ name, email, password }) => {
    const users = readJSON("users", []);
    const cleanEmail = email.trim().toLowerCase();

    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "This email is already registered." };
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: cleanEmail,
      password,
    };
    localStorage.setItem("users", JSON.stringify([...users, newUser]));
    saveSession(newUser);
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const users = readJSON("users", []);
    const cleanEmail = email.trim().toLowerCase();
    const found = users.find(
      (u) => u.email === cleanEmail && u.password === password
    );

    if (!found) {
      return { ok: false, error: "Wrong email or password." };
    }
    saveSession(found);
    return { ok: true };
  };

  // تسجيل الدخول بجوجل (تجريبي في الفرونت إند حاليًا)
  const loginWithGoogle = () => {
    try {
      const users = readJSON("users", []);
      const googleEmail = "nour.google@tal3a.app";
      let found = users.find((u) => u.email === googleEmail);

      if (!found) {
        found = {
          id: Date.now(),
          name: "Nour Google",
          email: googleEmail,
          provider: "google",
        };
        localStorage.setItem("users", JSON.stringify([...users, found]));
      }

      saveSession(found);
      return { ok: true };
    } catch {
      return { ok: false, error: "Google sign-in failed. Please try again." };
    }
  };

  // جديد: تغيير الباسورد لحساب موجود
  const resetPassword = ({ email, newPassword }) => {
    const users = readJSON("users", []);
    const cleanEmail = email.trim().toLowerCase();
    const index = users.findIndex((u) => u.email === cleanEmail);

    if (index === -1) {
      return { ok: false, error: "No account found with this email." };
    }

    users[index] = { ...users[index], password: newPassword };
    localStorage.setItem("users", JSON.stringify(users));
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        loginWithGoogle,
        resetPassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}