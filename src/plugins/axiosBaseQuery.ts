import { BASE_URL } from '@/constants/urls';
import { refreshToken } from '@/utils/refreshToken';
import axios, { isAxiosError } from 'axios';

import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { AxiosResponse, AxiosError } from 'axios';

export const axiosBaseQuery =
  (): BaseQueryFn<{
    url: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    data?: unknown;
    params?: unknown;
    auth?: boolean;
  }> =>
  async ({ url, method, data, params, auth }) => {
    const getAuthHeaders = (): Record<string, string> => {
      const token = localStorage.getItem('accessToken');
      return token ? { authorization: token } : {};
    };

    const makeRequest = async (
      headers: Record<string, string>
    ): Promise<AxiosResponse> => {
      return await axios({
        url: `${BASE_URL}${url}`,
        method,
        data,
        params,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      });
    };

    try {
      const result = await makeRequest(auth ? getAuthHeaders() : {});
      return { data: result.data };
    } catch (axiosError: unknown) {
      if (isAxiosError(axiosError)) {
        const error = axiosError as AxiosError;

        if (error.response?.status === 403) {
          const newToken = await refreshToken();

          if (newToken) {
            const result = await makeRequest(getAuthHeaders());
            return { data: result.data };
          }
        }

        return {
          error: {
            status: error.response?.status,
            data: error.response?.data ?? error.message,
          },
        };
      }

      return {
        error: {
          status: 500,
          data: (axiosError as Error).message || 'Unknown error',
        },
      };
    }
  };
