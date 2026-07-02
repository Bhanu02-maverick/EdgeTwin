import { useQuery } from '@tanstack/react-query';
import { alertService } from '../services/alertService.js';

export const useAlerts = () => useQuery({ queryKey: ['alerts'], queryFn: alertService.getAlerts });
