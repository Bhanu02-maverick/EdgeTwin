import { requestWithFallback } from './baseService.js';
import { predictionsMock } from '../mocks/predictionsMock.js';

export const predictionService = {
  getPredictions: () => requestWithFallback((api) => api.get('/api/predictions'), predictionsMock),
};
