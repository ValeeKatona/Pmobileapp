const express = require('express');
const router = express.Router();

// Instagram webhook endpoint
router.post('/instagram', (req, res) => {
  try {
    const { entry } = req.body;
    
    if (!entry || !Array.isArray(entry)) {
      return res.status(400).json({ error: 'Invalid Instagram webhook format' });
    }
    
    entry.forEach(item => {
      if (item.changes && Array.isArray(item.changes)) {
        item.changes.forEach(change => {
          if (change.value && change.value.media) {
            const media = change.value.media;
            
            // Extract post information from Instagram webhook
            const newPost = {
              platform: 'instagram',
              content: media.caption || 'New Instagram post',
              image_url: media.media_url || null,
              external_link: `https://instagram.com/p/${media.id}`,
              instagram_id: media.id,
              media_type: media.media_type,
              timestamp: media.timestamp
            };
            
            // Add the new post and notify clients
            const addNewPost = global.addNewPost;
            if (addNewPost) {
              addNewPost(newPost);
              console.log('Instagram webhook processed:', newPost);
            }
          }
        });
      }
    });
    
    res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('Instagram webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

// Threads webhook endpoint
router.post('/threads', (req, res) => {
  try {
    const { entry } = req.body;
    
    if (!entry || !Array.isArray(entry)) {
      return res.status(400).json({ error: 'Invalid Threads webhook format' });
    }
    
    entry.forEach(item => {
      if (item.changes && Array.isArray(item.changes)) {
        item.changes.forEach(change => {
          if (change.value && change.value.post) {
            const post = change.value.post;
            
            // Extract post information from Threads webhook
            const newPost = {
              platform: 'threads',
              content: post.text || 'New Threads post',
              image_url: post.media && post.media.length > 0 ? post.media[0].url : null,
              external_link: `https://threads.net/@djnexus/post/${post.id}`,
              threads_id: post.id,
              author: post.author,
              timestamp: post.timestamp
            };
            
            // Add the new post and notify clients
            const addNewPost = global.addNewPost;
            if (addNewPost) {
              addNewPost(newPost);
              console.log('Threads webhook processed:', newPost);
            }
          }
        });
      }
    });
    
    res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('Threads webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

// Generic social media webhook endpoint
router.post('/social', (req, res) => {
  try {
    const { platform, content, image_url, external_link, metadata } = req.body;
    
    if (!platform || !content) {
      return res.status(400).json({ error: 'Platform and content are required' });
    }
    
    const validPlatforms = ['instagram', 'threads', 'twitter', 'facebook', 'youtube', 'tiktok'];
    if (!validPlatforms.includes(platform)) {
      return res.status(400).json({ error: 'Invalid platform' });
    }
    
    // Create new post from webhook data
    const newPost = {
      platform,
      content,
      image_url,
      external_link,
      metadata: metadata || {}
    };
    
    // Add the new post and notify clients
    const addNewPost = global.addNewPost;
    if (addNewPost) {
      addNewPost(newPost);
      console.log(`${platform} webhook processed:`, newPost);
      
      res.status(200).json({ 
        status: 'ok',
        message: 'Post created successfully',
        post: newPost
      });
    } else {
      res.status(500).json({ error: 'Server not ready' });
    }
  } catch (error) {
    console.error('Social webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

// Webhook verification endpoint (for Instagram/Threads webhook setup)
router.get('/verify', (req, res) => {
  const { 'hub.mode': mode, 'hub.verify_token': token, 'hub.challenge': challenge } = req.query;
  
  // Verify token should match what you set in Instagram/Threads developer console
  const VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN || 'dj-portfolio-verify-token';
  
  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('Webhook verified successfully');
    res.status(200).send(challenge);
  } else {
    console.log('Webhook verification failed');
    res.status(403).json({ error: 'Verification failed' });
  }
});

module.exports = router;
