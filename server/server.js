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

// Root route / Health & Overview
app.get('/', (req, res) => {
  const clientDistIndex = path.join(__dirname, '../client/dist/index.html');
  if (req.accepts('html') && require('fs').existsSync(clientDistIndex)) {
    return res.sendFile(clientDistIndex);
  }
  res.json({
    success: true,
    service: 'Somnath Jamadar Portfolio API Server',
    status: 'online',
    version: '1.0.0',
    documentation: {
      health: 'GET /api/health',
      profile: 'GET /api/profile',
      skills: 'GET /api/skills',
      projects: 'GET /api/projects',
      experience: 'GET /api/experience',
      education: 'GET /api/education',
      achievements: 'GET /api/achievements',
      contact: 'POST /api/contact',
      stats: 'GET /api/stats'
    }
  });
});

// Serve built frontend assets if present
const clientDist = path.join(__dirname, '../client/dist');
app.use(express.static(clientDist));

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

// 404 Catch-All Handler
app.use((req, res) => {
  // If request accepts HTML and client build exists, route to client index.html (SPA fallback)
  const clientDistIndex = path.join(__dirname, '../client/dist/index.html');
  if (req.accepts('html') && require('fs').existsSync(clientDistIndex)) {
    return res.sendFile(clientDistIndex);
  }
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} does not exist.`
    }
  });
});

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
