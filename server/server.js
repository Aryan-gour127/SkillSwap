/**
 * SkillSwap Backend Server (Node.js + Express + Socket.IO ready)
 */
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'SkillSwap API Node is online',
    timestamp: new Date().toISOString()
  });
});

// Service Metadata API
app.get('/api/info', (req, res) => {
  res.json({
    name: 'SkillSwap API',
    version: '1.10.0',
    features: ['exchanges', 'credits', 'matching', 'passport']
  });
});

// Structured 404 Handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    path: req.originalUrl
  });
});

// Start Server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`⚡ SkillSwap API Server listening on port ${PORT}`);
  });
}

export default app;
