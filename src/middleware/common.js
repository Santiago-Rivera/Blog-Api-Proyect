// Error handling middleware
import config from '../../config.js';

export const errorHandler = (err, req, res, next) => {
  console.error(`[${new Date().toISOString()}] Error:`, err.stack);
  
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: config.NODE_ENV === 'development' ? err.message : 'Something went wrong!'
  });
};

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: 'Route not found'
  });
};

export const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const path = req.path;
  const ip = req.ip || req.connection.remoteAddress;
  
  console.log(`[${timestamp}] ${method} ${path} - ${ip}`);
  next();
};

export const corsHandler = (req, res, next) => {
  res.header('Access-Control-Allow-Origin', config.CORS.ALLOWED_ORIGINS.join(','));
  res.header('Access-Control-Allow-Methods', config.CORS.ALLOWED_METHODS.join(', '));
  res.header('Access-Control-Allow-Headers', config.CORS.ALLOWED_HEADERS.join(', '));
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
};