// Frontend Integration for DJ Portfolio Social Media Backend
// This file shows how to connect your React Native app to get social media posts and notifications

// Base API configuration
const API_BASE_URL = 'http://localhost:3000/api'; // Change this to your backend URL
const SOCKET_URL = 'http://localhost:3000'; // Change this to your backend URL

// Simple API Service for Social Media Posts
class SocialMediaAPI {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Get all social media posts
  async getSocialPosts() {
    try {
      const response = await fetch(`${this.baseURL}/social`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to fetch social posts:', error);
      throw error;
    }
  }

  // Get posts by platform (instagram, threads, etc.)
  async getPostsByPlatform(platform) {
    try {
      const response = await fetch(`${this.baseURL}/social/platform/${platform}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Failed to fetch ${platform} posts:`, error);
      throw error;
    }
  }

  // Get latest posts (last 5)
  async getLatestPosts() {
    try {
      const response = await fetch(`${this.baseURL}/social/latest`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Failed to fetch latest posts:', error);
      throw error;
    }
  }

  // Get specific post by ID
  async getPostById(id) {
    try {
      const response = await fetch(`${this.baseURL}/social/${id}`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`Failed to fetch post ${id}:`, error);
      throw error;
    }
  }
}

// Socket.IO Service for Real-time Notifications
class SocialMediaSocket {
  constructor() {
    this.socket = null;
    this.isConnected = false;
    this.listeners = new Map();
  }

  // Connect to the backend
  connect() {
    if (this.socket) {
      this.socket.disconnect();
    }

    // Import socket.io-client in your React Native app
    // const io = require('socket.io-client');
    
    this.socket = io(SOCKET_URL);

    this.socket.on('connect', () => {
      console.log('Connected to social media backend');
      this.isConnected = true;
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from social media backend');
      this.isConnected = false;
    });

    // Listen for new posts
    this.socket.on('new-social-post', (post) => {
      console.log('New social media post received:', post);
      this.notifyListeners('new-post', post);
    });

    // Listen for posts updates
    this.socket.on('social-posts-update', (posts) => {
      console.log('Social media posts updated:', posts);
      this.notifyListeners('posts-update', posts);
    });

    return this.socket;
  }

  // Disconnect from the backend
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Add event listener
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  // Remove event listener
  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  // Notify all listeners for an event
  notifyListeners(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in ${event} listener:`, error);
        }
      });
    }
  }

  // Check connection status
  getConnectionStatus() {
    return this.isConnected;
  }
}

// React Native Hook Example
// Add this to your React Native app

/*
import { useState, useEffect, useCallback } from 'react';
import { SocialMediaAPI, SocialMediaSocket } from './SocialMediaAPI';

const useSocialMedia = () => {
  const [socialPosts, setSocialPosts] = useState([]);
  const [latestPosts, setLatestPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const api = new SocialMediaAPI();
  const socket = new SocialMediaSocket();

  // Load all social posts
  const loadSocialPosts = useCallback(async () => {
    try {
      setIsLoading(true);
      const posts = await api.getSocialPosts();
      setSocialPosts(posts);
    } catch (error) {
      console.error('Failed to load social posts:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Load latest posts
  const loadLatestPosts = useCallback(async () => {
    try {
      const posts = await api.getLatestPosts();
      setLatestPosts(posts);
    } catch (error) {
      console.error('Failed to load latest posts:', error);
    }
  }, []);

  // Load posts by platform
  const loadPostsByPlatform = useCallback(async (platform) => {
    try {
      setIsLoading(true);
      const posts = await api.getPostsByPlatform(platform);
      return posts;
    } catch (error) {
      console.error(`Failed to load ${platform} posts:`, error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Setup socket connection and listeners
  useEffect(() => {
    // Connect to socket
    socket.connect();

    // Listen for new posts
    const handleNewPost = (post) => {
      setSocialPosts(prev => [post, ...prev]);
      setLatestPosts(prev => [post, ...prev.slice(0, 4)]);
    };

    // Listen for posts updates
    const handlePostsUpdate = (posts) => {
      setSocialPosts(posts);
      setLatestPosts(posts.slice(0, 5));
    };

    // Listen for connection status
    const handleConnectionChange = () => {
      setIsConnected(socket.getConnectionStatus());
    };

    socket.on('new-post', handleNewPost);
    socket.on('posts-update', handlePostsUpdate);
    socket.on('connect', handleConnectionChange);
    socket.on('disconnect', handleConnectionChange);

    // Load initial data
    loadSocialPosts();
    loadLatestPosts();

    // Cleanup
    return () => {
      socket.off('new-post', handleNewPost);
      socket.off('posts-update', handlePostsUpdate);
      socket.off('connect', handleConnectionChange);
      socket.off('disconnect', handleConnectionChange);
      socket.disconnect();
    };
  }, [loadSocialPosts, loadLatestPosts]);

  return {
    socialPosts,
    latestPosts,
    isLoading,
    isConnected,
    loadSocialPosts,
    loadLatestPosts,
    loadPostsByPlatform,
  };
};

// Usage in component
const SocialMediaScreen = () => {
  const {
    socialPosts,
    latestPosts,
    isLoading,
    isConnected,
    loadPostsByPlatform,
  } = useSocialMedia();

  const handlePlatformFilter = async (platform) => {
    try {
      const posts = await loadPostsByPlatform(platform);
      console.log(`${platform} posts:`, posts);
    } catch (error) {
      console.error(`Failed to load ${platform} posts:`, error);
    }
  };

  if (isLoading) {
    return <Text>Loading social media posts...</Text>;
  }

  return (
    <View>
      <Text>Connection Status: {isConnected ? 'Connected' : 'Disconnected'}</Text>
      <Text>Total Posts: {socialPosts.length}</Text>
      <Text>Latest Posts: {latestPosts.length}</Text>
      
      <Button title="Load Instagram Posts" onPress={() => handlePlatformFilter('instagram')} />
      <Button title="Load Threads Posts" onPress={() => handlePlatformFilter('threads')} />
      
      {/* Display your posts here */}
      {latestPosts.map(post => (
        <View key={post.id}>
          <Text>{post.platform.toUpperCase()}</Text>
          <Text>{post.content}</Text>
          <Text>{post.date}</Text>
        </View>
      ))}
    </View>
  );
};
*/

// Export the classes
module.exports = {
  SocialMediaAPI,
  SocialMediaSocket,
};
