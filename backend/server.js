
// =============================================
// PICKNTEST BACKEND SERVER
// Node.js + Express.js + MongoDB
// =============================================

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const connectDB = require('./config/database');

// =============================================
// ROUTE IMPORTS
// =============================================

const paymentRoutes = require('./routes/paymentRoutes');

// Keep your existing route imports here.

// Example:
// const enquiryRoutes = require('./routes/enquiryRoutes');

// =============================================
// INITIALIZE EXPRESS
// =============================================

const app = express();

// =============================================
// MIDDLEWARE
// =============================================

app.use(helmet());

app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan('dev'));

// =============================================
// DATABASE CONNECTION
// =============================================

connectDB();

// =============================================
// API ROUTES
// =============================================

// Razorpay payment routes
app.use('/api/payments', paymentRoutes);

// Keep your existing API routes here.

// Example:
// app.use('/api/enquiries', enquiryRoutes);

// =============================================
// HEALTH CHECK
// =============================================

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'PickNTest Backend API is running.'
  });
});

// =============================================
// 404 HANDLER
// =============================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found.',
    path: req.originalUrl
  });
});

// =============================================
// GLOBAL ERROR HANDLER
// =============================================

app.use((err, req, res, next) => {
  console.error('Server error:', err);

  res.status(err.status || 500).json({
    success: false,
    message: 'Internal server error.'
  });
});

// =============================================
// START SERVER
// =============================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`PickNTest server running on port ${PORT}`);
});
