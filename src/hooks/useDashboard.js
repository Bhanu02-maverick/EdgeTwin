import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../services/dashboardService.js';

export const useDashboard = () => useQuery({ queryKey: ['dashboard'], queryFn: dashboardService.getOverview });
