import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export function useAuth() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Charger utilisateur au montage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("access");

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    } else {
      setUser(null);
      setIsAuthenticated(false);
    }
  }, []);

  // Déconnexion
  const logout = useCallback(() => {
    localStorage.removeItem("access");
    localStorage.removeItem("user");
    setUser(null);
    setIsAuthenticated(false);
    navigate("/login", { replace: true });
  }, [navigate]);

  // Connexion manuelle (si besoin dans ton SignIn)
  const login = useCallback((data) => {
    if (data?.user && data?.access) {
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("access", data.access);
      setUser(data.user);
      setIsAuthenticated(true);
    }
  }, []);

  return { user, isAuthenticated, login, logout };
}
