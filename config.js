// Configuration file for the Blog API application

export const config = {
  // Server configurations
  API_PORT: process.env.API_PORT || 4000,
  WEB_PORT: process.env.WEB_PORT || 3000,
  
  // API Configuration
  API_URL: process.env.API_URL || 'http://localhost:4000',
  
  // Environment
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  // CORS Configuration
  CORS: {
    ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS?.split(',') || ['*'],
    ALLOWED_METHODS: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    ALLOWED_HEADERS: ['Content-Type', 'Authorization']
  },
  
  // Validation limits
  VALIDATION: {
    MAX_TITLE_LENGTH: 200,
    MAX_CONTENT_LENGTH: 10000,
    MAX_AUTHOR_LENGTH: 100,
    MIN_TITLE_LENGTH: 1,
    MIN_CONTENT_LENGTH: 1,
    MIN_AUTHOR_LENGTH: 1
  },
  
  // Application metadata
  APP: {
    NAME: 'Professional Blog API',
    VERSION: '1.0.0',
    DESCRIPTION: 'A professional blog API with Express.js'
  }
};

export default config;