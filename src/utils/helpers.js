// Response utilities
export const successResponse = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    timestamp: new Date().toISOString()
  });
};

export const errorResponse = (res, error, message, statusCode = 400) => {
  return res.status(statusCode).json({
    success: false,
    error,
    message,
    timestamp: new Date().toISOString()
  });
};

export const notFoundResponse = (res, message = 'Resource not found') => {
  return errorResponse(res, 'Not Found', message, 404);
};

export const serverErrorResponse = (res, message = 'Internal server error') => {
  return errorResponse(res, 'Server Error', message, 500);
};

export const validationErrorResponse = (res, message) => {
  return errorResponse(res, 'Validation Error', message, 400);
};

// Date formatting utilities
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// String utilities
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

export const sanitizeHtml = (text) => {
  return text.replace(/<[^>]*>?/gm, '');
};