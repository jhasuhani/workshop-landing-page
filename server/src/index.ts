import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import enquiryRoutes from './routes/enquiry';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/enquiry', enquiryRoutes);

// Simple Health check route
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'OK',
    message: 'Server is running perfectly'
  });
});

// Connect to MongoDB
if (!MONGODB_URI) {
  console.error('Error: MONGODB_URI is not defined in the .env file!');
} else {
  mongoose
    .connect(MONGODB_URI)
    .then(() => {
      console.log('Connected to Online MongoDB successfully!');
    })
    .catch((err) => {
      console.error('Database connection error:', err.message);
    });
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});