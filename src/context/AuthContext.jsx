import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

const getUserId = (user) => user?.id || user?._id || null;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("skillsync_user");
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(localStorage.getItem("skillsync_token"));
  const [loading, setLoading] = useState(true);

  const setAuthState = (newToken, newUser) => {
    if (newToken) {
      localStorage.setItem("skillsync_token", newToken);
    } else {
      localStorage.removeItem("skillsync_token");
    }
    if (newUser) {
      localStorage.setItem("skillsync_user", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("skillsync_user");
    }
    setToken(newToken || null);
    setUser(newUser || null);
  };

  const logout = () => {
    setAuthState(null, null);
  };

  const fetchMe = async () => {
    try {
      const response = await api.get("/api/auth/me");
      const fetchedUser = response.data?.data?.user || null;
      if (fetchedUser) {
        localStorage.setItem("skillsync_user", JSON.stringify(fetchedUser));
      }
      setUser(fetchedUser);
    } catch (error) {
      const status = error?.response?.status;
      if (status === 401 || status === 403) {
        setAuthState(null, null);
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (payload) => {
    const response = await api.post("/api/auth/login", payload);
    const authData = response.data?.data || {};
    setAuthState(authData.token, authData.user);
    return authData.user;
  };

  const register = async (payload) => {
    const response = await api.post("/api/auth/register", payload);
    const authData = response.data?.data || {};
    setAuthState(authData.token, authData.user);
    return authData.user;
  };

  useEffect(() => {
    if (token) {
      fetchMe();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      login,
      register,
      logout,
      getUserId: () => getUserId(user),
    }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

