export interface SocialPost {
  id: string;
  platform: "instagram" | "facebook" | "threads";
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
  platformIcon: any;
}

export interface Track {
  id: string;
  title: string;
  genre: string;
  duration: string;
  plays: number;
  likes: number;
  releaseDate: string;
  isPlaying?: boolean;
}

export interface Event {
  id: string;
  title: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  attendees: number;
  ticketUrl?: string;
  status: "upcoming" | "past";
}