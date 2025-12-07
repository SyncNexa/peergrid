/**
 * Route paths for the application.
 * These define navigation paths, not API endpoints.
 */
export const AUTH_ROUTES = {
  INDEX: "/auth",
  LOGIN: "/auth/login",
  CALLBACK: "/auth/callback",
} as const;

export const APP_ROUTES = {
  HOME: "/",
  CHATS: "/chats",
  REELS: "/reels",
  DISCOVER: "/discover",
  FRIENDS: "/friends",
  PROFILE: "/profile",
  HUBS: "/hubs",
  SETTINGS: "/settings",
  IDENTITY: "/identity",
} as const;

export const USER_ROUTES = {
  ME: "/me",
} as const;
