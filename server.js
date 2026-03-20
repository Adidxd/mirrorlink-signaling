const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }   // allows anyone to connect
});

io.on('connection', (socket) => {
  console.log('✅ New user connected');

  socket.on('join-room', (room) => {
    socket.join(room);
    socket.to(room).emit('peer-joined');   // tells the other person "hey, someone joined"
  });

  socket.on('offer', (data) => socket.to(data.room).emit('offer', data));
  socket.on('answer', (data) => socket.to(data.room).emit('answer', data));
  socket.on('ice-candidate', (data) => socket.to(data.room).emit('ice-candidate', data));

  socket.on('disconnect', () => console.log('❌ User disconnected'));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`🚀 Signaling server running on port ${PORT}`));