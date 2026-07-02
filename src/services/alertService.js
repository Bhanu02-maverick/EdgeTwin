import { requestWithFallback } from './baseService.js';
import { alertsMock } from '../mocks/alertsMock.js';

export const alertService = {
  getAlerts: () => requestWithFallback((api) => api.get('/api/alerts'), alertsMock),
  resolveAlert: (id) => requestWithFallback((api) => api.patch(`/api/alerts/${id}`, { status: 'Resolved' }), { id, status: 'Resolved' }),
};
