import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { socketService } from '../services/socketService.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export const useRealtimeUpdates = () => {
  const queryClient = useQueryClient();
  const { token, isAuthenticated } = useAuth();
  const { notify } = useToast();

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    const socket = socketService.connect(token);
    const refresh = (...keys) => keys.forEach((key) => queryClient.invalidateQueries({ queryKey: [key] }));

    socket.on('sensor-update', () => refresh('sensors', 'dashboard', 'machines'));
    socket.on('prediction-update', () => refresh('predictions', 'dashboard', 'machines'));
    socket.on('machine-status', () => refresh('machines', 'dashboard'));
    socket.on('alert-generated', (alert) => {
      refresh('alerts', 'dashboard');
      notify(alert?.title || 'New alert generated', 'warning');
    });
    socket.on('maintenance-created', () => refresh('maintenance', 'dashboard'));
    socket.on('notification', (event) => event?.message && notify(event.message));

    return () => {
      socket.off('sensor-update');
      socket.off('prediction-update');
      socket.off('machine-status');
      socket.off('alert-generated');
      socket.off('maintenance-created');
      socket.off('notification');
    };
  }, [isAuthenticated, notify, queryClient, token]);
};
