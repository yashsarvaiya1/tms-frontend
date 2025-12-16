import { env } from 'next-runtime-env';

export const getApiBaseUrl = (): string => {
  if (typeof window !== 'undefined') {
    return env('NEXT_PUBLIC_API_BASE_URL') || 'http://127.0.0.1:8000';
  }
  return process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000';
};

export const getApiUrl = (): string => {
  return `${getApiBaseUrl()}/api`;
};
