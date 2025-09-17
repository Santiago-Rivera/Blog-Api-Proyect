import express from "express";
import bodyParser from "body-parser";
import config from "./config.js";

const app = express();
const port = config.API_PORT;

// In-memory data store
let posts = [
  {
    id: 1,
    title: "The Rise of Decentralized Finance",
    content:
      "Decentralized Finance (DeFi) is an emerging and rapidly evolving field in the blockchain industry. It refers to the shift from traditional, centralized financial systems to peer-to-peer finance enabled by decentralized technologies built on Ethereum and other blockchains. With the promise of reduced dependency on the traditional banking sector, DeFi platforms offer a wide range of services, from lending and borrowing to insurance and trading.",
    author: "Alex Thompson",
    date: "2023-08-01T10:00:00Z",
  },
  {
    id: 2,
    title: "The Impact of Artificial Intelligence on Modern Businesses",
    content:
      "Artificial Intelligence (AI) is no longer a concept of the future. It's very much a part of our present, reshaping industries and enhancing the capabilities of existing systems. From automating routine tasks to offering intelligent insights, AI is proving to be a boon for businesses. With advancements in machine learning and deep learning, businesses can now address previously insurmountable problems and tap into new opportunities.",
    author: "Mia Williams",
    date: "2023-08-05T14:30:00Z",
  },
  {
    id: 3,
    title: "Sustainable Living: Tips for an Eco-Friendly Lifestyle",
    content:
      "Sustainability is more than just a buzzword; it's a way of life. As the effects of climate change become more pronounced, there's a growing realization about the need to live sustainably. From reducing waste and conserving energy to supporting eco-friendly products, there are numerous ways we can make our daily lives more environmentally friendly. This post will explore practical tips and habits that can make a significant difference.",
    author: "Samuel Green",
    date: "2023-08-10T09:15:00Z",
  },
];

let lastId = 3;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', config.CORS.ALLOWED_ORIGINS.join(','));
  res.header('Access-Control-Allow-Methods', config.CORS.ALLOWED_METHODS.join(', '));
  res.header('Access-Control-Allow-Headers', config.CORS.ALLOWED_HEADERS.join(', '));
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Validation middleware
const validatePost = (req, res, next) => {
  const { title, content, author } = req.body;
  
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ 
      error: 'Validation Error',
      message: 'Title is required and must be a non-empty string' 
    });
  }
  
  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    return res.status(400).json({ 
      error: 'Validation Error',
      message: 'Content is required and must be a non-empty string' 
    });
  }
  
  if (!author || typeof author !== 'string' || author.trim().length === 0) {
    return res.status(400).json({ 
      error: 'Validation Error',
      message: 'Author is required and must be a non-empty string' 
    });
  }
  
  // Sanitize input
  req.body.title = title.trim();
  req.body.content = content.trim();
  req.body.author = author.trim();
  
  next();
};

// GET all posts
app.get("/posts", (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Error retrieving posts'
    });
  }
});

// GET a specific post by id
app.get("/posts/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Post ID must be a valid number'
      });
    }
    
    const post = posts.find((p) => p.id === id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Post not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Error retrieving post'
    });
  }
});

// POST a new post
app.post("/posts", validatePost, (req, res) => {
  try {
    const newId = lastId += 1;
    const post = {
      id: newId,
      title: req.body.title,
      content: req.body.content,
      author: req.body.author,
      date: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    lastId = newId;
    posts.push(post);
    
    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Error creating post'
    });
  }
});

// PATCH a post when you just want to update one parameter
app.patch("/posts/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Post ID must be a valid number'
      });
    }
    
    const post = posts.find((p) => p.id === id);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Post not found'
      });
    }

    // Validate and update fields
    if (req.body.title !== undefined) {
      if (typeof req.body.title !== 'string' || req.body.title.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          message: 'Title must be a non-empty string'
        });
      }
      post.title = req.body.title.trim();
    }
    
    if (req.body.content !== undefined) {
      if (typeof req.body.content !== 'string' || req.body.content.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          message: 'Content must be a non-empty string'
        });
      }
      post.content = req.body.content.trim();
    }
    
    if (req.body.author !== undefined) {
      if (typeof req.body.author !== 'string' || req.body.author.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Validation Error',
          message: 'Author must be a non-empty string'
        });
      }
      post.author = req.body.author.trim();
    }

    post.updatedAt = new Date().toISOString();

    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Error updating post'
    });
  }
});

// DELETE a specific post by providing the post id
app.delete("/posts/:id", (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Post ID must be a valid number'
      });
    }
    
    const index = posts.findIndex((p) => p.id === id);
    
    if (index === -1) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Post not found'
      });
    }

    const deletedPost = posts.splice(index, 1)[0];
    
    res.status(200).json({
      success: true,
      message: 'Post deleted successfully',
      data: deletedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Server Error',
      message: 'Error deleting post'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Server Error',
    message: 'Something went wrong!'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    message: 'Route not found'
  });
});

app.listen(port, () => {
  console.log(`🚀 Blog API server is running at http://localhost:${port}`);
  console.log(`📚 Available endpoints:`);
  console.log(`   GET    /posts     - Get all posts`);
  console.log(`   GET    /posts/:id - Get post by ID`);
  console.log(`   POST   /posts     - Create new post`);
  console.log(`   PATCH  /posts/:id - Update post`);
  console.log(`   DELETE /posts/:id - Delete post`);
});
