type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface ApiOptions<T> {
  payload?: any;
  defaultValue?: T;
  redact?: (value: T) => T;
}
