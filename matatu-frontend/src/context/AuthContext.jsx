import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import {
  getAccessToken,
  getRefreshToken,
  getUserRole,
  getUserData,
  setAccessToken,
  setRefreshToken,
  setUserRole,
  setUserData,
  clearAuthStorage,
} from "../utils/localStorage";
import { decodeJwt } from "../utils/helpers";
import { authService } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // On mount — restore auth state from localStorage
  useEffect(() => {
    const token = getAccessToken();
    const role = getUserRole();
    const userData = getUserData();

    if (token && role) {
      setUser(userData || { role });
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  // Login — store tokens and parse user info
  const login = useCallback((accessToken, refreshToken) => {
    const payload = decodeJwt(accessToken);
    const userData = {
      id: payload?.userId || payload?.id,
      username: payload?.username,
      email: payload?.email,
      role: payload?.role,
    };
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);
    setUserRole(payload?.role);
    setUserData(userData);
    setUser(userData);
    setIsAuthenticated(true);
  }, []);

  // Logout — clear storage and reset state
  const logout = useCallback(async () => {
    try {
      const refreshToken = getRefreshToken();
      if (refreshToken) await authService.logout(refreshToken);
    } catch (_) {
      // Ignore logout API errors — still clear locally
    } finally {
      clearAuthStorage();
      setUser(null);
      setIsAuthenticated(false);
    }
  }, []);

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    role: user?.role || null,
    isAdmin: user?.role === "admin",
    isUser: user?.role === "user",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
