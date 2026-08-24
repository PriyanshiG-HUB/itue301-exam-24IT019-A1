const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Middleware
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

// Route Handlers
const authRoutes = require('./routes/authRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const orderRoutes = require('./routes/orderRoutes');

dotenv.config();

const app = express();

// Standard middleware
app.use(cors());
app.use(express.json());

// Global request logger middleware
app.use(requestLogger);

// Health check route
app.get('/', (req, res) => {
  res.json({
    message: 'QuickBite API is running'
  });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/restaurants', restaurantRoutes);
app.use('/api/v1/orders', orderRoutes);

// Global Error Handler (MUST BE LAST)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Asynchronous MongoDB connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

// Start server after attempting MongoDB connection
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`QuickBite server running on port ${PORT}`);
  });
};

startServer();

module.exports = app;
