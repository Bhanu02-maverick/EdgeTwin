import { requestWithFallback } from './baseService.js';

export const authService = {
  login: (payload) =>
    requestWithFallback(
      (api) => api.post('/api/auth/login', payload),
      {
        token: 'demo-jwt-token',
        user: {
          name: 'Aarav Mehta',
          role: 'Reliability Lead',
          email: payload.email,
        },
      },
    ),
  forgotPassword: (payload) =>
    requestWithFallback((api) => api.post('/api/auth/forgot-password', payload), {
      message: 'Password reset instructions queued.',
    }),
};
