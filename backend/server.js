// =============================================
// PICKNTEST BACKEND SERVER
// Node.js + Express.js
// =============================================

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const connectDB = require('./config/db');

// Initialize Express
const app = express();

// Port configuration
const PORT = process.env.PORT || 5000;

// =============================================
// MIDDLEWARE
// =============================================

app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// =============================================
// BASIC ROUTES
// =============================================

// Welcome route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to PickNTest Backend API',
    version: '1.0.0'
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'PickNTest backend is running',
    timestamp: new Date()
  });
});

// =============================================
// 404 HANDLER
// =============================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API route not found'
  });
});

// =============================================
// GLOBAL ERROR HANDLER
// =============================================

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.status || 500).json({
    success: false,
    message: 'Internal server error'
  });
});

// =============================================
// START SERVER
// =============================================

const startServer = async () => {
  try {

    await connectDB();

    app.listen(PORT, () => {
      console.log('====================================');
      console.log(' PICKNTEST BACKEND STARTED');
      console.log('====================================');
      console.log(` Server: http://localhost:${PORT}`);
      console.log(` API: http://localhost:${PORT}/api`);
      console.log('====================================');
    });

  } catch (error) {
    console.error('Backend startup failed:', error.message);
    process.exit(1);
  }
};

startServer();