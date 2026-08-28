const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDB } = require('./db/database');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Somnath Jamadar Portfolio API Server',
    database: 'SQLite 3 (Connected)'
  });
});

// API Routes
app.use('/api', apiRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: err.message
  });
});

// Initialize DB and start server
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`=========================================`);
    console.log(`🚀 Somnath Jamadar Portfolio Backend`);
    console.log(`🌐 Server running at: http://localhost:${PORT}`);
    console.log(`🔌 Health check: http://localhost:${PORT}/api/health`);
    console.log(`=========================================`);
  });
}).catch(err => {
  console.error('Failed to initialize database before starting server:', err);
});
