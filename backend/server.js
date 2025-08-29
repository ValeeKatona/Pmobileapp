const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { createServer } = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// In-memory storage for social media posts (in production, you'd use a real database)
let socialPosts = [
  {
    id: 1,
    platform: 'instagram',
    content: 'Just dropped my latest track "Midnight Pulse" - available now on all streaming platforms! 🎵',
    image_url: 'https://example.com/instagram1.jpg',
    posted_at: new Date('2024-01-15T10:00:00Z'),
    external_link: 'https://instagram.com/p/example1'
  },
  {
    id: 2,
    platform: 'threads',
    content: 'Amazing energy at last night\'s show in Miami! Thank you to everyone who came out 🔥',
    image_url: 'https://example.com/threads1.jpg',
    posted_at: new Date('2024-01-14T20:00:00Z'),
    external_link: 'https://threads.net/@djnexus/example1'
  },
  {
    id: 3,
    platform: 'instagram',
    content: 'Working on something special in the studio. New EP coming soon... 👀',
    image_url: 'https://example.com/instagram2.jpg',
    posted_at: new Date('2024-01-13T15:00:00Z'),
    external_link: 'https://instagram.com/p/example2'
  }
];

// Routes
app.use('/api/social', require('./routes/social'));
app.use('/api/webhooks', require('./routes/webhooks'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Socket.IO connection handling for real-time notifications
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  // Send current posts to newly connected client
  socket.emit('social-posts-update', socialPosts);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Function to add new social media post and notify all clients
function addNewPost(post) {
  const newPost = {
    id: socialPosts.length + 1,
    ...post,
    posted_at: new Date()
  };
  
  socialPosts.unshift(newPost); // Add to beginning
  
  // Notify all connected clients about the new post
  io.emit('new-social-post', newPost);
  io.emit('social-posts-update', socialPosts);
  
  console.log('New post added and notification sent:', newPost);
}

// Make addNewPost available globally for testing
global.addNewPost = addNewPost;

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`🚀 DJ Portfolio Social Media Backend running on port ${PORT}`);
  console.log(`📱 Ready to serve social media updates!`);
  console.log(`🔔 Socket.IO notifications enabled`);
});

module.exports = { app, io, addNewPost };
