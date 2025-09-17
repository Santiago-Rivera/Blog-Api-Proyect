// API routes for blog posts
import express from 'express';
import {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
} from '../controllers/postsController.js';
import { validatePost, validatePartialPost, validateId } from '../middleware/validation.js';

const router = express.Router();

// GET all posts
router.get('/posts', getAllPosts);

// GET a specific post by id
router.get('/posts/:id', validateId, getPostById);

// POST a new post
router.post('/posts', validatePost, createPost);

// PATCH a post (partial update)
router.patch('/posts/:id', validateId, validatePartialPost, updatePost);

// DELETE a specific post by id
router.delete('/posts/:id', validateId, deletePost);

export default router;