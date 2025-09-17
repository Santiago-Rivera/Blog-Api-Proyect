// Blog Post Model
export class Post {
  constructor(id, title, content, author, date = null) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
    this.date = date || new Date().toISOString();
    this.createdAt = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  // Update post fields
  update(fields) {
    if (fields.title !== undefined) this.title = fields.title;
    if (fields.content !== undefined) this.content = fields.content;
    if (fields.author !== undefined) this.author = fields.author;
    this.updatedAt = new Date().toISOString();
  }

  // Convert to JSON representation
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      content: this.content,
      author: this.author,
      date: this.date,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  // Static method to create from plain object
  static fromObject(obj) {
    const post = new Post(obj.id, obj.title, obj.content, obj.author, obj.date);
    if (obj.createdAt) post.createdAt = obj.createdAt;
    if (obj.updatedAt) post.updatedAt = obj.updatedAt;
    return post;
  }
}

export default Post;