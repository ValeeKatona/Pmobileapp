import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Play, Pause, Download, Heart } from "lucide-react-native";

const { width } = Dimensions.get("window");

interface Track {
  id: string;
  title: string;
  genre: string;
  duration: string;
  plays: number;
  likes: number;
  releaseDate: string;
  isPlaying?: boolean;
}

const mockTracks: Track[] = [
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
  {
    id: "4",
    title: "Neon Nights",
    genre: "Techno",
    duration: "7:12",
    plays: 6700,
    likes: 445,
    releaseDate: "2023-12-10",
  },
  {
    id: "5",
    title: "Ocean Waves",
    genre: "Ambient House",
    duration: "8:30",
    plays: 4300,
    likes: 320,
    releaseDate: "2023-11-28",
  },
];

export default function TracksScreen() {
  const [playingTrack, setPlayingTrack] = React.useState<string | null>(null);

  const handlePlayPause = (trackId: string) => {
    if (playingTrack === trackId) {
      setPlayingTrack(null);
    } else {
      setPlayingTrack(trackId);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const renderTrack = (track: Track) => {
    const isPlaying = playingTrack === track.id;
    
    return (
      <View key={track.id} style={styles.trackCard}>
        <LinearGradient
          colors={isPlaying ? ["#8B5CF6", "#EC4899"] : ["#1F2937", "#374151"]}
          style={styles.trackGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.trackContent}>
            <TouchableOpacity
              style={styles.playButton}
              onPress={() => handlePlayPause(track.id)}
            >
              {isPlaying ? (
                <Pause color="#FFFFFF" size={24} />
              ) : (
                <Play color="#FFFFFF" size={24} />
              )}
            </TouchableOpacity>
            
            <View style={styles.trackInfo}>
              <Text style={styles.trackTitle}>{track.title}</Text>
              <Text style={styles.trackGenre}>{track.genre}</Text>
              <View style={styles.trackStats}>
                <Text style={styles.statText}>{formatNumber(track.plays)} plays</Text>
                <Text style={styles.statText}>•</Text>
                <Text style={styles.statText}>{track.duration}</Text>
              </View>
            </View>
            
            <View style={styles.trackActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Heart color="#EC4899" size={20} />
                <Text style={styles.actionText}>{formatNumber(track.likes)}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionButton}>
                <Download color="#3B82F6" size={20} />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={["#111827", "#1F2937"]}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Tracks</Text>
          <Text style={styles.headerSubtitle}>Latest releases and fan favorites</Text>
        </View>
        
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {mockTracks.map(renderTrack)}
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>More tracks coming soon!</Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
  },
  gradient: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#9CA3AF",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  trackCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  trackGradient: {
    padding: 16,
  },
  trackContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  trackGenre: {
    fontSize: 14,
    color: "#E5E7EB",
    marginBottom: 4,
  },
  trackStats: {
    flexDirection: "row",
    alignItems: "center",
  },
  statText: {
    fontSize: 12,
    color: "#D1D5DB",
    marginRight: 8,
  },
  trackActions: {
    alignItems: "center",
  },
  actionButton: {
    alignItems: "center",
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    color: "#E5E7EB",
    marginTop: 4,
  },
  footer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  footerText: {
    color: "#6B7280",
    fontSize: 14,
    textAlign: "center",
  },
});