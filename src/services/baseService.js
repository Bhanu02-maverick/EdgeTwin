import api from './api.js';

const shouldUseMocks = () => import.meta.env.VITE_ENABLE_MOCKS !== 'false';

export const requestWithFallback = async (request, fallback) => {
  try {
    return await request(api);
  } catch (error) {
    if (shouldUseMocks()) return typeof fallback === 'function' ? fallback() : fallback;
    throw error;
  }
};
