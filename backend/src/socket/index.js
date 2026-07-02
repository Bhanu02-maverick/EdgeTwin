import { Server } from 'socket.io';

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: process.env.FRONTEND_ORIGIN?.split(',') || '*', credentials: true },
  });
  io.on('connection', (socket) => {
    socket.emit('notification', { title: 'Connected', message: 'Realtime EdgeTwin channel active' });
  });
  return io;
};

export const emitEvent = (event, payload) => {
  io?.emit(event, payload);
};
