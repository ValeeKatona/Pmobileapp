const express = require('express');
const router = express.Router();

// GET all social posts
router.get('/', (req, res) => {
  try {
    // Get posts from the global variable in server.js
    const socialPosts = global.socialPosts || [];
    
    // Format the data to match frontend expectations
    const formattedPosts = socialPosts.map(post => ({
      id: post.id,
      platform: post.platform,
      content: post.content,
      image_url: post.image_url,
      external_link: post.external_link,
      date: formatTimeAgo(post.posted_at)
    }));
    
    res.json(formattedPosts);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// GET social posts by platform
router.get('/platform/:platform', (req, res) => {
  try {
    const { platform } = req.params;
    const socialPosts = global.socialPosts || [];
    
    const filteredPosts = socialPosts.filter(post => post.platform === platform);
    
    const formattedPosts = filteredPosts.map(post => ({
      id: post.id,
      platform: post.platform,
      content: post.content,
      image_url: post.image_url,
      external_link: post.external_link,
      date: formatTimeAgo(post.posted_at)
    }));
    
    res.json(formattedPosts);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// POST new social post (for testing - in production this would come from webhooks)
router.post('/', (req, res) => {
  try {
    const { platform, content, image_url, external_link } = req.body;
    
    if (!platform || !content) {
      return res.status(400).json({ error: 'Platform and content are required' });
    }
    
    const validPlatforms = ['instagram', 'threads', 'twitter', 'facebook', 'youtube', 'tiktok'];
    if (!validPlatforms.includes(platform)) {
      return res.status(400).json({ error: 'Invalid platform' });
    }
    
    // Use the global function to add new post and send notifications
    const addNewPost = global.addNewPost;
    if (addNewPost) {
      addNewPost({
        platform,
        content,
        image_url,
        external_link
      });
      
      res.status(201).json({ 
        message: 'Post created successfully',
        post: {
          platform,
          content,
          image_url,
          external_link,
          date: 'Just now'
        }
      });
    } else {
      res.status(500).json({ error: 'Server not ready' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// GET latest posts (last 5)
router.get('/latest', (req, res) => {
  try {
    const socialPosts = global.socialPosts || [];
    const latestPosts = socialPosts.slice(0, 5);
    
    const formattedPosts = latestPosts.map(post => ({
      id: post.id,
      platform: post.platform,
      content: post.content,
      image_url: post.image_url,
      external_link: post.external_link,
      date: formatTimeAgo(post.posted_at)
    }));
    
    res.json(formattedPosts);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// GET post by ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const socialPosts = global.socialPosts || [];
    
    const post = socialPosts.find(p => p.id === parseInt(id));
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    const formattedPost = {
      id: post.id,
      platform: post.platform,
      content: post.content,
      image_url: post.image_url,
      external_link: post.external_link,
      date: formatTimeAgo(post.posted_at)
    };
    
    res.json(formattedPost);
  } catch (error) {
    res.status(500).json({ error: 'Server error', details: error.message });
  }
});

// Helper function to format time ago
function formatTimeAgo(dateString) {
  const now = new Date();
  const postDate = new Date(dateString);
  const diffInSeconds = Math.floor((now - postDate) / 1000);
  
  if (diffInSeconds < 60) {
    return 'Just now';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }
}

module.exports = router;
