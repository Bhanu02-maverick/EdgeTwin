import { useQuery } from '@tanstack/react-query';
import { predictionService } from '../services/predictionService.js';

export const usePredictions = () => useQuery({ queryKey: ['predictions'], queryFn: predictionService.getPredictions });
