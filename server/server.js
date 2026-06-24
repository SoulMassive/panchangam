import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import apiRouter from './routes/api.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', apiRouter);

// Basic health check route
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// Connect to MongoDB
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/panchang';

console.log('Connecting to MongoDB...');
mongoose.connect(mongoUri)
  .then(() => {
    console.log('MongoDB successfully connected.');
  })
  .catch((err) => {
    console.error('MongoDB connection failed. Continuing server launch in fallback offline-database mode.', err.message);
  });

// Start Express Server
app.listen(PORT, () => {
  console.log(`Panchang Almanac Server running on port ${PORT}`);
  console.log('API routes registered under /api');
});
