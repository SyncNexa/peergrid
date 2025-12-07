/**
 * Centralized configuration for storage keys and API endpoints.
 * Modify these constants to adjust paths and identifiers across the application.
 */

// ============ Storage Keys ============
export const STORAGE = {
  // Key for storing SAuth tokens (accessToken, refreshToken, expiresAt, scope)
  AUTH_TOKENS: "peergrid_auth",
  // SAuth state parameter for CSRF protection (temporary, session-based)
  AUTH_STATE: "peergrid_auth_state",
} as const;

// ============ SAuth Endpoints ============
export const SAUTH_ENDPOINTS = {
  // Authorization endpoint: initiates the SAuth flow
  AUTHORIZE: "/api/v1/sauth/authorize",
  // Token endpoint: exchanges code for access token
  TOKEN: "/api/v1/sauth/token",
  // User info endpoint: fetches authenticated user's profile
  USERINFO: "/api/v1/sauth/userinfo",
} as const;

// ============ API Endpoints ============
export const API_ENDPOINTS = {
  // Base path for API calls (used relative to VITE_API_URL)
  // Add app-specific endpoints here as needed
  ME: "/me",
} as const;
