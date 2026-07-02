import { requestWithFallback } from './baseService.js';
import { sensorsMock } from '../mocks/sensorsMock.js';

export const sensorService = {
  getLiveSensors: () => requestWithFallback((api) => api.get('/api/sensors/live'), sensorsMock),
};
