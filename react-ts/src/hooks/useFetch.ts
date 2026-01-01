import { useEffect, useState } from "react";

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// interface useFetchProps {
//   url: URL;
//   body?: JSON;
//   headers?: Headers;
// }
export const useFetch = <T>({ url, body }: { url: string; body?: JSON }) => {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      setState((prevState) => ({ ...prevState, loading: true }));
      try {
        const res: Response = await fetch(url);
        const json = (await res.json()) as T;

        setState((prevState) => ({ ...prevState, data: json }));
      } catch (err) {
        setState((prevState) => ({
          ...prevState,
          error: err instanceof Error ? err.message : "Unknown error",
        }));
      } finally {
        setState((prevState) => ({ ...prevState, loading: false }));
      }
    };

    fetchData();
  }, [url, body]);

  return {
    state,
  };
};
