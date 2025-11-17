require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Environment variables
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
  });
});

// WebSocket connection
io.on('connection', (socket) => {
  console.log(`New client connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });

  socket.on('message', (data) => {
    console.log(`Message from ${socket.id}:`, data);
    io.emit('broadcast', { from: socket.id, data });
  });
});

// API Routes (placeholder)
app.use('/api/auth', require('./routes/auth') || {});
app.use('/api/users', require('./routes/users') || {});
app.use('/api/clips', require('./routes/clips') || {});
app.use('/api/marketplace', require('./routes/marketplace') || {});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.path}`,
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    ...(NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`✍  Centra-Clip server is running on port ${PORT}`);
  console.log(`🔗 Environment: ${NODE_ENV}`);
  console.log(`🌟 WebSocket ready`);
});

module.exports = app;
