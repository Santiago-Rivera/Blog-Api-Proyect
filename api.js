// Professional Blog API Server
import express from "express";
import bodyParser from "body-parser";
import config from "./config.js";
import apiRoutes from "./src/routes/apiRoutes.js";
import { 
  errorHandler, 
  notFoundHandler, 
  requestLogger, 
  corsHandler 
} from "./src/middleware/common.js";

const app = express();
const port = config.API_PORT;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(corsHandler);
app.use(requestLogger);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is healthy',
    version: config.APP.VERSION,
    timestamp: new Date().toISOString()
  });
});

// API info endpoint
app.get('/info', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      name: config.APP.NAME,
      version: config.APP.VERSION,
      description: config.APP.DESCRIPTION,
      environment: config.NODE_ENV,
      endpoints: {
        health: '/health',
        posts: '/posts',
        'post by id': '/posts/:id'
      }
    }
  });
});

// API Routes
app.use('/', apiRoutes);

// Error handling middleware (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`🚀 ${config.APP.NAME} is running at http://localhost:${port}`);
  console.log(`🌍 Environment: ${config.NODE_ENV}`);
  console.log(`📚 Available endpoints:`);
  console.log(`   GET    /health    - Health check`);
  console.log(`   GET    /info      - API information`);
  console.log(`   GET    /posts     - Get all posts`);
  console.log(`   GET    /posts/:id - Get post by ID`);
  console.log(`   POST   /posts     - Create new post`);
  console.log(`   PATCH  /posts/:id - Update post`);
  console.log(`   DELETE /posts/:id - Delete post`);
  console.log(`📖 Documentation: Check README.md for more details`);
});