import { useQuery } from '@tanstack/react-query';
import { maintenanceService } from '../services/maintenanceService.js';

export const useMaintenance = () => useQuery({ queryKey: ['maintenance'], queryFn: maintenanceService.getMaintenance });
