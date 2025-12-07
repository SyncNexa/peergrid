interface AuthContext {
  beginLogin: () => void;
  handleCallback: (code: string, state?: string | null) => Promise<void>;
  logout: () => void;
  isLoggedIn: boolean;
  authLoading: boolean;
  error: string | null;
}

interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number; // epoch ms
  scope?: string;
}
