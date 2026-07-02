import { requestWithFallback } from './baseService.js';
import { maintenanceMock } from '../mocks/maintenanceMock.js';

export const maintenanceService = {
  getMaintenance: () => requestWithFallback((api) => api.get('/api/maintenance'), maintenanceMock),
};
