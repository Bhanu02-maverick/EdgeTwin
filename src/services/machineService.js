import { requestWithFallback } from './baseService.js';
import { machinesMock } from '../mocks/machinesMock.js';

export const machineService = {
  getMachines: () => requestWithFallback((api) => api.get('/api/machines'), machinesMock),
  getMachineById: (id) =>
    requestWithFallback(
      (api) => api.get(`/api/machines/${id}`),
      () => machinesMock.find((machine) => machine.id === id) || machinesMock[0],
    ),
};
