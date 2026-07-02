import { useQuery } from '@tanstack/react-query';
import { machineService } from '../services/machineService.js';

export const useMachines = () => useQuery({ queryKey: ['machines'], queryFn: machineService.getMachines });

export const useMachine = (id) =>
  useQuery({ queryKey: ['machines', id], queryFn: () => machineService.getMachineById(id), enabled: Boolean(id) });
