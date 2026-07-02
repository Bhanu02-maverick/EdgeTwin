import { useQuery } from '@tanstack/react-query';
import { sensorService } from '../services/sensorService.js';

export const useSensors = () => useQuery({ queryKey: ['sensors', 'live'], queryFn: sensorService.getLiveSensors, refetchInterval: 15000 });
