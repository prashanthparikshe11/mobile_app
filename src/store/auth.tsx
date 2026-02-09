import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { auth } from "../../../../packages/core/auth";
import { storage } from "../../../../packages/core/storage";

type AuthStatus = "checking" | "logged_out" | "logged_in";

type AuthContextValue = {
  status: AuthStatus;
  token: string | null;
  error: string | null;
  requestOtp: (phone: string) => Promise<string>;
  verifyOtp: (phone: string, otp: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [status, setStatus] = useState<AuthStatus>("checking");
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    storage
      .getToken()
      .then((t) => {
        if (t) {
          setToken(t);
          setStatus("logged_in");
        } else {
          setStatus("logged_out");
        }
      })
      .catch(() => setStatus("logged_out"));
  }, []);

  const requestOtp = async (phone: string) => {
    setError(null);
    const code = await auth.requestOtp(phone);
    return code;
  };

  const verifyOtp = async (phone: string, otp: string) => {
    setError(null);
    try {
      const tokenValue = await auth.verifyOtp(phone, otp);
      await storage.setToken(tokenValue);
      setToken(tokenValue);
      setStatus("logged_in");
    } catch (err: any) {
      setError(err.message || "Verification failed");
    }
  };

  const logout = async () => {
    await storage.clearToken();
    setToken(null);
    setStatus("logged_out");
  };

  const value = useMemo(
    () => ({ status, token, error, requestOtp, verifyOtp, logout }),
    [status, token, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};
