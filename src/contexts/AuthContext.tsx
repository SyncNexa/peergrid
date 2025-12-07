import React, { createContext, useCallback, useEffect, useState } from "react";
import { STORAGE, SAUTH_ENDPOINTS } from "../config/constants";

export const AuthContext = createContext<AuthContext>({
  beginLogin: () => {
    console.log("Method used outside of context");
  },
  handleCallback: async () => {
    console.log("Method used outside of context");
  },
  logout: () => {
    console.log("Method used outside of context");
  },
  isLoggedIn: false,
  authLoading: false,
  error: null,
});

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const idpBase = import.meta.env.VITE_IDP_BASE_URL as string | undefined;
  const clientId = import.meta.env.VITE_IDP_CLIENT_ID as string | undefined;
  const appId = import.meta.env.VITE_IDP_APP_ID as string | undefined;
  const clientSecret = import.meta.env.VITE_IDP_CLIENT_SECRET as
    | string
    | undefined;
  const redirectUri =
    (import.meta.env.VITE_IDP_REDIRECT_URI as string | undefined) ||
    `${window.location.origin}/auth/callback`;
  const scope =
    (import.meta.env.VITE_IDP_SCOPE as string | undefined) ||
    "profile student:profile";

  const persistTokens = (tokens: AuthTokens) => {
    localStorage.setItem(STORAGE.AUTH_TOKENS, JSON.stringify(tokens));
    setIsLoggedIn(true);
  };

  const loadTokens = () => {
    try {
      const raw = localStorage.getItem(STORAGE.AUTH_TOKENS);
      if (!raw) return null;
      return JSON.parse(raw) as AuthTokens;
    } catch {
      return null;
    }
  };

  const beginLogin = useCallback(async () => {
    if (!idpBase || !clientId || !appId) {
      setError("Identity provider not configured");
      return;
    }
    setError(null);
    const state = crypto.randomUUID();
    sessionStorage.setItem(STORAGE.AUTH_STATE, state);
    const authorizeUrl = new URL(SAUTH_ENDPOINTS.AUTHORIZE, idpBase);
    authorizeUrl.searchParams.set("app_id", appId);
    authorizeUrl.searchParams.set("scopes", scope);
    authorizeUrl.searchParams.set("redirect_uri", redirectUri);
    authorizeUrl.searchParams.set("state", state);
    window.location.assign(authorizeUrl.toString());
  }, [appId, clientId, idpBase, redirectUri, scope]);

  const handleCallback = useCallback(
    async (code: string, state?: string | null) => {
      if (!idpBase || !clientId || !appId || !clientSecret) {
        throw new Error("Identity provider not configured");
      }
      const storedState = sessionStorage.getItem(STORAGE.AUTH_STATE);
      if (storedState && state && storedState !== state)
        throw new Error("State mismatch");

      setAuthLoading(true);
      setError(null);
      try {
        const tokenUrl = new URL(SAUTH_ENDPOINTS.TOKEN, idpBase).toString();
        const payload = {
          grant_type: "authorization_code",
          code,
          client_id: clientId,
          client_secret: clientSecret,
          app_id: appId,
          redirect_uri: redirectUri,
        };
        const res = await fetch(tokenUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body?.message || "Token exchange failed");
        }
        const data = (await res.json()) as {
          access_token: string;
          refresh_token?: string;
          expires_in?: number;
          scope?: string;
        };
        const expiresAt = data.expires_in
          ? Date.now() + data.expires_in * 1000
          : undefined;
        persistTokens({
          accessToken: data.access_token,
          refreshToken: data.refresh_token,
          expiresAt,
          scope: data.scope,
        });
      } catch (err: any) {
        setError(err?.message || "Login failed");
        throw err;
      } finally {
        setAuthLoading(false);
        sessionStorage.removeItem(STORAGE.AUTH_STATE);
      }
    },
    [appId, clientId, clientSecret, idpBase, redirectUri]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE.AUTH_TOKENS);
    setIsLoggedIn(false);
  }, []);

  useEffect(() => {
    const tokens = loadTokens();
    if (tokens?.accessToken) {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        beginLogin,
        handleCallback,
        logout,
        isLoggedIn,
        authLoading,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
