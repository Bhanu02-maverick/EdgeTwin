import { requestWithFallback } from './baseService.js';

export const chatService = {
  ask: (payload) =>
    requestWithFallback((api) => api.post('/api/chat', payload), {
      answer:
        'Machine CNC-24 shows elevated vibration and temperature drift. Inspect bearing lubrication, verify motor alignment, and schedule a controlled stop within 18 hours.',
    }),
};
