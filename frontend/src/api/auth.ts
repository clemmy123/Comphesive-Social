import api from '../api/client';
import type { User } from '../store/authSlice';

export interface LoginResponse {
  data: {
    token: string;
    user: User;
  };
}

export const authApi = {
  login: (email: string, password: string) =>
    api.post<LoginResponse>('/auth/login', { email, password }),
  logout: () => api.post('/auth/logout'),
  me: () => api.get<{ data: User }>('/auth/me'),
};
