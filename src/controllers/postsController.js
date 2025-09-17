// Blog posts controller
import Post from '../models/Post.js';
import { 
  successResponse, 
  errorResponse, 
  notFoundResponse, 
  serverErrorResponse 
} from '../utils/helpers.js';

// In-memory data store (in a real app, this would be a database)
let posts = [
  new Post(
    1,
    "The Rise of Decentralized Finance",
    "Decentralized Finance (DeFi) is an emerging and rapidly evolving field in the blockchain industry. It refers to the shift from traditional, centralized financial systems to peer-to-peer finance enabled by decentralized technologies built on Ethereum and other blockchains. With the promise of reduced dependency on the traditional banking sector, DeFi platforms offer a wide range of services, from lending and borrowing to insurance and trading.",
    "Alex Thompson",
    "2023-08-01T10:00:00Z"
  ),
  new Post(
    2,
    "The Impact of Artificial Intelligence on Modern Businesses",
    "Artificial Intelligence (AI) is no longer a concept of the future. It's very much a part of our present, reshaping industries and enhancing the capabilities of existing systems. From automating routine tasks to offering intelligent insights, AI is proving to be a boon for businesses. With advancements in machine learning and deep learning, businesses can now address previously insurmountable problems and tap into new opportunities.",
    "Mia Williams",
    "2023-08-05T14:30:00Z"
  ),
  new Post(
    3,
    "Sustainable Living: Tips for an Eco-Friendly Lifestyle",
    "Sustainability is more than just a buzzword; it's a way of life. As the effects of climate change become more pronounced, there's a growing realization about the need to live sustainably. From reducing waste and conserving energy to supporting eco-friendly products, there are numerous ways we can make our daily lives more environmentally friendly. This post will explore practical tips and habits that can make a significant difference.",
    "Samuel Green",
    "2023-08-10T09:15:00Z"
  ),
];

let lastId = 3;

// Get all posts
export const getAllPosts = async (req, res) => {
  try {
    return successResponse(res, posts, 'Posts retrieved successfully', 200);
  } catch (error) {
    console.error('Error retrieving posts:', error);
    return serverErrorResponse(res, 'Error retrieving posts');
  }
};

// Get a specific post by ID
export const getPostById = async (req, res) => {
  try {
    const id = req.params.id;
    const post = posts.find((p) => p.id === id);
    
    if (!post) {
      return notFoundResponse(res, 'Post not found');
    }
    
    return successResponse(res, post, 'Post retrieved successfully');
  } catch (error) {
    console.error('Error retrieving post:', error);
    return serverErrorResponse(res, 'Error retrieving post');
  }
};

// Create a new post
export const createPost = async (req, res) => {
  try {
    const newId = ++lastId;
    const post = new Post(newId, req.body.title, req.body.content, req.body.author);
    
    posts.push(post);
    
    return successResponse(res, post, 'Post created successfully', 201);
  } catch (error) {
    console.error('Error creating post:', error);
    return serverErrorResponse(res, 'Error creating post');
  }
};

// Update a post
export const updatePost = async (req, res) => {
  try {
    const id = req.params.id;
    const post = posts.find((p) => p.id === id);
    
    if (!post) {
      return notFoundResponse(res, 'Post not found');
    }

    // Update the post
    post.update(req.body);
    
    return successResponse(res, post, 'Post updated successfully');
  } catch (error) {
    console.error('Error updating post:', error);
    return serverErrorResponse(res, 'Error updating post');
  }
};

// Delete a post
export const deletePost = async (req, res) => {
  try {
    const id = req.params.id;
    const index = posts.findIndex((p) => p.id === id);
    
    if (index === -1) {
      return notFoundResponse(res, 'Post not found');
    }

    const deletedPost = posts.splice(index, 1)[0];
    
    return successResponse(res, deletedPost, 'Post deleted successfully');
  } catch (error) {
    console.error('Error deleting post:', error);
    return serverErrorResponse(res, 'Error deleting post');
  }
};