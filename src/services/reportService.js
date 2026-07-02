import { requestWithFallback } from './baseService.js';

export const reportService = {
  generateReport: (payload) =>
    requestWithFallback((api) => api.post('/api/report', payload), {
      id: Date.now(),
      status: 'generated',
      downloadUrl: '#',
    }),
};
