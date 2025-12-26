
import { useState, useCallback } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

interface UseApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  headers?: Record<string, string>;
  body?: any;
}

interface UseApiResult<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
  fetchData: (endpoint: string, options?: UseApiOptions) => Promise<T | null>;
}

export function useApi<T>(): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchData = useCallback(async (endpoint: string, options: UseApiOptions = {}) => {
    setIsLoading(true);
    setError(null);

    const { method = 'GET', headers = {}, body } = options;

    try {
      const token = localStorage.getItem('token');
      const defaultHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      };
      if (token) {
        defaultHeaders['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method,
        headers: { ...defaultHeaders, ...headers },
        body: body ? JSON.stringify(body) : null,
      });

      let result;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        result = await response.json();
      } else {
        const text = await response.text();
        setError(text || 'Something went wrong');
        setIsLoading(false);
        return null;
      }

      if (!response.ok) {
        // Handle validation errors
        let errorMessage = 'Something went wrong';
        if (result.errors) {
          const errorMessages = Object.values(result.errors).flat();
          errorMessage = errorMessages.join(', ');
        } else if (result.message) {
          errorMessage = result.message;
        }
        setError(errorMessage);
        setIsLoading(false);
        // Return the error response so components can access it
        return { ...result, _isError: true };
      }

      setData(result);
      setIsLoading(false);
      return result;
    } catch (err: any) {
      const errorMessage = err.message || 'An error occurred';
      setError(errorMessage);
      setIsLoading(false);
      return null;
    }
  }, []);

  return { data, error, isLoading, fetchData };
}
