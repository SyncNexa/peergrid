import { useCallback, useEffect, useState } from "react";
import { ApiService } from "../lib/apiService";

export function useApiGet<T>(
  endpoint: string,
  defaultValue: T,
  redact?: (value: T) => T
) {
  const [data, setData] = useState<T>(defaultValue);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await ApiService.request<T>("GET", endpoint, { redact });
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, error, loading, refetch: fetchData };
}
