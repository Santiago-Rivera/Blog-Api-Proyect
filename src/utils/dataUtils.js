// Data formatting and sanitization utilities
export const formatPostData = (post) => {
  return {
    id: post.id,
    title: sanitizeTitle(post.title),
    content: sanitizeContent(post.content),
    author: sanitizeAuthor(post.author),
    date: formatDateForDisplay(post.date),
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
    readingTime: calculateReadingTime(post.content)
  };
};

export const sanitizeTitle = (title) => {
  return title
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/\s+/g, ' '); // Normalize whitespace
};

export const sanitizeContent = (content) => {
  return content
    .trim()
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
    .replace(/javascript:/gi, '') // Remove javascript: protocols
    .replace(/on\w+\s*=/gi, ''); // Remove event handlers
};

export const sanitizeAuthor = (author) => {
  return author
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/\s+/g, ' '); // Normalize whitespace
};

export const formatDateForDisplay = (dateString) => {
  const date = new Date(dateString);
  
  if (isNaN(date.getTime())) {
    return 'Fecha inválida';
  }
  
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // If less than 1 day ago, show "hace X horas"
  if (diffDays === 1) {
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    if (diffHours < 24) {
      if (diffHours === 0) {
        const diffMinutes = Math.floor(diffTime / (1000 * 60));
        return diffMinutes <= 1 ? 'hace un momento' : `hace ${diffMinutes} minutos`;
      }
      return diffHours === 1 ? 'hace 1 hora' : `hace ${diffHours} horas`;
    }
  }
  
  // If less than a week ago, show "hace X días"
  if (diffDays < 7) {
    return diffDays === 1 ? 'hace 1 día' : `hace ${diffDays} días`;
  }
  
  // Otherwise show formatted date
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const calculateReadingTime = (content) => {
  const wordsPerMinute = 200; // Average reading speed
  const words = content.trim().split(/\s+/).length;
  const readingTime = Math.ceil(words / wordsPerMinute);
  
  return readingTime === 1 ? '1 min de lectura' : `${readingTime} min de lectura`;
};

export const generateSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[áàäâ]/g, 'a')
    .replace(/[éèëê]/g, 'e')
    .replace(/[íìïî]/g, 'i')
    .replace(/[óòöô]/g, 'o')
    .replace(/[úùüû]/g, 'u')
    .replace(/[ñ]/g, 'n')
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Remove multiple consecutive hyphens
    .replace(/^-|-$/g, ''); // Remove leading/trailing hyphens
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const truncateContent = (content, maxLength = 150) => {
  if (content.length <= maxLength) return content;
  
  // Find the last complete word within the limit
  const truncated = content.substr(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  if (lastSpace === -1) return truncated + '...';
  
  return truncated.substr(0, lastSpace) + '...';
};