import express from "express";
import bodyParser from "body-parser";
import axios from "axios";
import config from "./config.js";

const app = express();
const port = config.WEB_PORT;
const API_URL = config.API_URL;

app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Route to render the main page
app.get("/", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/posts`);
    const posts = response.data.data || response.data; // Handle both old and new API format
    res.render("index.ejs", { posts });
  } catch (error) {
    console.error('Error fetching posts:', error.message);
    res.render("index.ejs", { posts: [] });
  }
});

// Route to render the edit page
app.get("/new", (req, res) => {
  res.render("modify.ejs", { heading: "New Post", submit: "Create Post" });
});

app.get("/edit/:id", async (req, res) => {
  try {
    const response = await axios.get(`${API_URL}/posts/${req.params.id}`);
    const post = response.data.data || response.data; // Handle both old and new API format
    res.render("modify.ejs", {
      heading: "Edit Post",
      submit: "Update Post",
      post: post,
    });
  } catch (error) {
    console.error('Error fetching post:', error.message);
    res.redirect("/");
  }
});

// Create a new post
app.post("/api/posts", async (req, res) => {
  try {
    const response = await axios.post(`${API_URL}/posts`, req.body);
    res.redirect("/");
  } catch (error) {
    console.error('Error creating post:', error.response?.data || error.message);
    res.render("modify.ejs", {
      heading: "New Post",
      submit: "Create Post",
      error: error.response?.data?.message || "Error creating post"
    });
  }
});

// Partially update a post
app.post("/api/posts/:id", async (req, res) => {
  try {
    const response = await axios.patch(
      `${API_URL}/posts/${req.params.id}`,
      req.body
    );
    res.redirect("/");
  } catch (error) {
    console.error('Error updating post:', error.response?.data || error.message);
    try {
      const postResponse = await axios.get(`${API_URL}/posts/${req.params.id}`);
      const post = postResponse.data.data || postResponse.data;
      res.render("modify.ejs", {
        heading: "Edit Post",
        submit: "Update Post",
        post: post,
        error: error.response?.data?.message || "Error updating post"
      });
    } catch (fetchError) {
      res.redirect("/");
    }
  }
});

// Delete a post
app.get("/api/posts/delete/:id", async (req, res) => {
  try {
    await axios.delete(`${API_URL}/posts/${req.params.id}`);
    res.redirect("/");
  } catch (error) {
    console.error('Error deleting post:', error.response?.data || error.message);
    res.redirect("/");
  }
});

app.listen(port, () => {
  console.log(`🌐 Blog Web Server is running at http://localhost:${port}`);
  console.log(`📡 Connected to API at ${API_URL}`);
  console.log(`🎨 Serving static files from 'public' directory`);
});
