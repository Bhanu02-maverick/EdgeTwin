import { requestWithFallback } from './baseService.js';
import { dashboardMock } from '../mocks/dashboardMock.js';

export const dashboardService = {
  getOverview: () => requestWithFallback((api) => api.get('/api/dashboard'), dashboardMock),
};
