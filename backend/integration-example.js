// Frontend Integration Example for DJ Portfolio App
// This file shows how to connect your React Native app to the backend

// Base API configuration
const API_BASE_URL = 'http://localhost:3000/api'; // Change this to your backend URL
const SOCKET_URL = 'http://localhost:3000'; // Change this to your backend URL

// API Service Class
class DJPortfolioAPI {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = null;
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
  }

  // Get headers with authentication
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  // Generic API request method
  async request(endpoint, options = {}) {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const config = {
        headers: this.getHeaders(),
        ...options,
      };

      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Authentication Methods
  async login(username, password) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    
    if (data.token) {
      this.setToken(data.token);
    }
    
    return data;
  }

  async register(username, email, password) {
    const data = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password }),
    });
    
    if (data.token) {
      this.setToken(data.token);
    }
    
    return data;
  }

  async getProfile() {
    return await this.request('/auth/profile');
  }

  // Social Media Methods
  async getSocialPosts() {
    return await this.request('/social');
  }

  async getSocialPostsByPlatform(platform) {
    return await this.request(`/social/platform/${platform}`);
  }

  async createSocialPost(postData) {
    return await this.request('/social', {
      method: 'POST',
      body: JSON.stringify(postData),
    });
  }

  // Music Methods
  async getMusicTracks() {
    return await this.request('/music');
  }

  async getMusicTrack(id) {
    return await this.request(`/music/${id}`);
  }

  async getMusicByGenre(genre) {
    return await this.request(`/music/genre/${genre}`);
  }

  async createMusicTrack(trackData) {
    return await this.request('/music', {
      method: 'POST',
      body: JSON.stringify(trackData),
    });
  }

  // Events Methods
  async getEvents() {
    return await this.request('/events');
  }

  async getUpcomingEvents() {
    return await this.request('/events/upcoming');
  }

  async getEventsByLocation(city) {
    return await this.request(`/events/location/${city}`);
  }

  async createEvent(eventData) {
    return await this.request('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  }

  // File Upload Methods
  async uploadAudioFile(audioFile) {
    const formData = new FormData();
    formData.append('audio', audioFile);

    const response = await fetch(`${this.baseURL}/upload/audio`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.token}`,
      },
      body: formData,
    });

    return await response.json();
  }

  async uploadImageFile(imageFile) {
    const formData = new FormData();
    formData.append('image', imageFile);

    const response = await fetch(`${this.baseURL}/upload/image`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.token}`,
      },
      body: formData,
    });

    return await response.json();
  }
}

// Socket.IO Integration
class DJPortfolioSocket {
  constructor() {
    this.socket = null;
    this.isConnected = false;
  }

  connect(token = null) {
    if (this.socket) {
      this.socket.disconnect();
    }

    this.socket = io(SOCKET_URL, {
      auth: token ? { token } : {},
    });

    this.socket.on('connect', () => {
      console.log('Connected to backend');
      this.isConnected = true;
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from backend');
      this.isConnected = false;
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Join specific rooms for real-time updates
  joinRoom(room) {
    if (this.socket && this.isConnected) {
      this.socket.emit('join-room', room);
    }
  }

  // Listen for specific events
  on(event, callback) {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  // Emit events to backend
  emit(event, data) {
    if (this.socket && this.isConnected) {
      this.socket.emit(event, data);
    }
  }
}

// React Native Integration Example
// Add this to your React Native app

/*
import { DJPortfolioAPI, DJPortfolioSocket } from './DJPortfolioAPI';

// Initialize API and Socket
const api = new DJPortfolioAPI();
const socket = new DJPortfolioSocket();

// Example usage in a React component
const useDJPortfolio = () => {
  const [socialPosts, setSocialPosts] = useState([]);
  const [musicTracks, setMusicTracks] = useState([]);
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Load social posts
  const loadSocialPosts = async () => {
    try {
      setIsLoading(true);
      const posts = await api.getSocialPosts();
      setSocialPosts(posts);
    } catch (error) {
      console.error('Failed to load social posts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Load music tracks
  const loadMusicTracks = async () => {
    try {
      setIsLoading(true);
      const tracks = await api.getMusicTracks();
      setMusicTracks(tracks);
    } catch (error) {
      console.error('Failed to load music tracks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Load events
  const loadEvents = async () => {
    try {
      setIsLoading(true);
      const eventList = await api.getUpcomingEvents();
      setEvents(eventList);
    } catch (error) {
      console.error('Failed to load events:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Login user
  const login = async (username, password) => {
    try {
      const result = await api.login(username, password);
      socket.connect(result.token);
      return result;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  // Upload audio file
  const uploadAudio = async (audioFile) => {
    try {
      const result = await api.uploadAudioFile(audioFile);
      return result;
    } catch (error) {
      console.error('Audio upload failed:', error);
      throw error;
    }
  };

  return {
    socialPosts,
    musicTracks,
    events,
    isLoading,
    loadSocialPosts,
    loadMusicTracks,
    loadEvents,
    login,
    uploadAudio,
  };
};

// Usage in component
const DJPortfolioScreen = () => {
  const {
    socialPosts,
    musicTracks,
    events,
    isLoading,
    loadSocialPosts,
    loadMusicTracks,
    loadEvents,
    login,
  } = useDJPortfolio();

  useEffect(() => {
    // Load initial data
    loadSocialPosts();
    loadMusicTracks();
    loadEvents();
  }, []);

  const handleLogin = async () => {
    try {
      await login('djnexus', 'password123');
      // Handle successful login
    } catch (error) {
      // Handle login error
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <View>
      <Text>Social Posts: {socialPosts.length}</Text>
      <Text>Music Tracks: {musicTracks.length}</Text>
      <Text>Events: {events.length}</Text>
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
};
*/

// Export the classes
module.exports = {
  DJPortfolioAPI,
  DJPortfolioSocket,
};
