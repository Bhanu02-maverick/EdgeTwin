import { io } from 'socket.io-client';

let socket;

export const socketService = {
  connect(token) {
    if (socket?.connected) return socket;
    socket = io(import.meta.env.VITE_API_BASE_URL || window.location.origin, {
      autoConnect: true,
      auth: token ? { token } : undefined,
      transports: ['websocket', 'polling'],
    });
    return socket;
  },
  disconnect() {
    socket?.disconnect();
    socket = undefined;
  },
  on(event, handler) {
    socket?.on(event, handler);
    return () => socket?.off(event, handler);
  },
};
