// Validation utilities
import config from '../../config.js';

export const validatePost = (req, res, next) => {
  const { title, content, author } = req.body;
  
  // Title validation
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ 
      success: false,
      error: 'Validation Error',
      message: 'Title is required and must be a non-empty string' 
    });
  }
  
  if (title.trim().length > config.VALIDATION.MAX_TITLE_LENGTH) {
    return res.status(400).json({ 
      success: false,
      error: 'Validation Error',
      message: `Title must be less than ${config.VALIDATION.MAX_TITLE_LENGTH} characters` 
    });
  }
  
  // Content validation
  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    return res.status(400).json({ 
      success: false,
      error: 'Validation Error',
      message: 'Content is required and must be a non-empty string' 
    });
  }
  
  if (content.trim().length > config.VALIDATION.MAX_CONTENT_LENGTH) {
    return res.status(400).json({ 
      success: false,
      error: 'Validation Error',
      message: `Content must be less than ${config.VALIDATION.MAX_CONTENT_LENGTH} characters` 
    });
  }
  
  // Author validation
  if (!author || typeof author !== 'string' || author.trim().length === 0) {
    return res.status(400).json({ 
      success: false,
      error: 'Validation Error',
      message: 'Author is required and must be a non-empty string' 
    });
  }
  
  if (author.trim().length > config.VALIDATION.MAX_AUTHOR_LENGTH) {
    return res.status(400).json({ 
      success: false,
      error: 'Validation Error',
      message: `Author name must be less than ${config.VALIDATION.MAX_AUTHOR_LENGTH} characters` 
    });
  }
  
  // Sanitize input
  req.body.title = title.trim();
  req.body.content = content.trim();
  req.body.author = author.trim();
  
  next();
};

export const validatePartialPost = (req, res, next) => {
  const { title, content, author } = req.body;
  
  // Validate title if provided
  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Title must be a non-empty string'
      });
    }
    
    if (title.trim().length > config.VALIDATION.MAX_TITLE_LENGTH) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: `Title must be less than ${config.VALIDATION.MAX_TITLE_LENGTH} characters`
      });
    }
    
    req.body.title = title.trim();
  }
  
  // Validate content if provided
  if (content !== undefined) {
    if (typeof content !== 'string' || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Content must be a non-empty string'
      });
    }
    
    if (content.trim().length > config.VALIDATION.MAX_CONTENT_LENGTH) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: `Content must be less than ${config.VALIDATION.MAX_CONTENT_LENGTH} characters`
      });
    }
    
    req.body.content = content.trim();
  }
  
  // Validate author if provided
  if (author !== undefined) {
    if (typeof author !== 'string' || author.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: 'Author must be a non-empty string'
      });
    }
    
    if (author.trim().length > config.VALIDATION.MAX_AUTHOR_LENGTH) {
      return res.status(400).json({
        success: false,
        error: 'Validation Error',
        message: `Author name must be less than ${config.VALIDATION.MAX_AUTHOR_LENGTH} characters`
      });
    }
    
    req.body.author = author.trim();
  }
  
  next();
};

export const validateId = (req, res, next) => {
  const id = parseInt(req.params.id);
  
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      message: 'Post ID must be a valid number'
    });
  }
  
  req.params.id = id;
  next();
};