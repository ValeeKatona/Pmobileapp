import { SocialPost, Track, Event } from "@/types/social";
import { Instagram, Facebook } from "lucide-react-native";

export const mockSocialPosts: SocialPost[] = [
  {
    id: "1",
    platform: "instagram",
    content: "Just dropped my latest mix! 🔥 Can't wait for you all to hear it. Link in bio! #NewMusic #DJ #ElectronicMusic",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    likes: 234,
    comments: 18,
    timestamp: "2h ago",
    platformIcon: Instagram,
  },
  {
    id: "2",
    platform: "facebook",
    content: "Thank you everyone who came out to the show last night! The energy was incredible 🎵✨",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop",
    likes: 156,
    comments: 24,
    timestamp: "1d ago",
    platformIcon: Facebook,
  },
  {
    id: "3",
    platform: "instagram",
    content: "Studio vibes tonight 🎧 Working on something special for next weekend's set",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=400&fit=crop",
    likes: 189,
    comments: 12,
    timestamp: "2d ago",
    platformIcon: Instagram,
  },
];

export const mockTracks: Track[] = [
  {
    id: "1",
    title: "Midnight Vibes",
    genre: "Deep House",
    duration: "4:32",
    plays: 12500,
    likes: 890,
    releaseDate: "2024-01-15",
  },
  {
    id: "2",
    title: "Electric Dreams",
    genre: "Progressive House",
    duration: "6:18",
    plays: 8900,
    likes: 654,
    releaseDate: "2024-01-08",
  },
  {
    id: "3",
    title: "Sunset Boulevard",
    genre: "Tech House",
    duration: "5:45",
    plays: 15600,
    likes: 1200,
    releaseDate: "2023-12-22",
  },
];

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Electric Nights Festival",
    venue: "Warehouse District",
    location: "Los Angeles, CA",
    date: "2024-02-15",
    time: "10:00 PM",
    attendees: 1200,
    ticketUrl: "https://tickets.example.com",
    status: "upcoming",
  },
  {
    id: "2",
    title: "Rooftop Sessions",
    venue: "Sky Lounge",
    location: "Miami, FL",
    date: "2024-02-28",
    time: "8:00 PM",
    attendees: 300,
    ticketUrl: "https://tickets.example.com",
    status: "upcoming",
  },
];