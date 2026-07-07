import { BASE_URL } from '@/constants/urls.ts';
import axios from 'axios';

export const refreshToken = async (): Promise<string> => {
  let token = '';
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) return '';
  try {
    const refreshResponse = await axios.post<{
      success: boolean;
      accessToken: string;
      refreshToken: string;
    }>(`${BASE_URL}/auth/token`, { token: refreshToken });

    if (refreshResponse.data.success) {
      const { accessToken, refreshToken: newRefreshToken } = refreshResponse.data;
      token = accessToken;
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', newRefreshToken);
    }
  } catch (refreshError) {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    console.error('Failed to refresh token', refreshError);
  }

  return token;
};
