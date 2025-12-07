import { STORAGE } from "../config/constants";

export const ApiService = {
  async request<T>(
    method: HttpMethod,
    endpoint: string,
    options: ApiOptions<T> = {}
  ) {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE.AUTH_TOKENS) ?? "null"
    );
    const token = stored?.accessToken;

    const config: RequestInit = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: method !== "GET" ? JSON.stringify(options.payload ?? {}) : null,
    };

    const res = await fetch(import.meta.env.VITE_API_URL + endpoint, config);

    if (res.status === 401) {
      localStorage.removeItem(STORAGE.AUTH_TOKENS);
      throw new Error("Unauthorized");
    }

    if (!res.ok) {
      const errorBody = await res.json().catch(() => ({}));
      const message = errorBody?.message || "Request failed";
      console.log(`HTTP Error: ${message}`);
      throw new Error(message);
    }

    const data = (await res.json()) as T;
    return options.redact ? options.redact(data) : data;
  },
};
