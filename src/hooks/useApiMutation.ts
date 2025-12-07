import { useState } from "react";
import { ApiService } from "../lib/apiService";

export function useApiMutation<T>(method: "POST" | "PUT" | "DELETE" | "PATCH") {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);

  const mutate = async (endpoint: string, payload?: any) => {
    try {
      setLoading(true);
      const result = await ApiService.request<T>(method, endpoint, { payload });
      setData(result);
      return result;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { mutate, data, loading, error };
}
