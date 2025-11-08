"use client";
// client/src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [access, setAccess] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      const storedToken = localStorage.getItem("access");

      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        setAccess(storedToken);
        setIsAuthenticated(true);
      }
      setLoading(false); // Fin du chargement
    }
  }, []);

  // Sauvegarder les changements dans localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (user && access) {
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("access", access);
      } else {
        localStorage.removeItem("user");
        localStorage.removeItem("access");
      }
    }
  }, [user, access]);

  const login = ({ user, access }) => {
    setUser(user);
    setAccess(access);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setAccess(null);
    setIsAuthenticated(false);
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
      localStorage.removeItem("access");
    }
  };

  return (
    <AuthContext.Provider value={{ user, access, isAuthenticated, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}