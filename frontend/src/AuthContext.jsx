import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "./api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("deskflow_access")) {
      setLoading(false);
      return;
    }
    authApi.me().then(setUser).catch(() => {
      localStorage.removeItem("deskflow_access");
      localStorage.removeItem("deskflow_refresh");
    }).finally(() => setLoading(false));
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    async login(credentials) {
      const result = await authApi.login(credentials);
      localStorage.setItem("deskflow_access", result.access);
      localStorage.setItem("deskflow_refresh", result.refresh);
      setUser(result.user);
    },
    async register(data) {
      await authApi.register(data);
    },
    async logout() {
      try { await authApi.logout(); } finally {
        localStorage.removeItem("deskflow_access");
        localStorage.removeItem("deskflow_refresh");
        setUser(null);
      }
    },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
