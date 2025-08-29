import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Heart, MessageCircle, Share, Instagram, Facebook } from "lucide-react-native";

const { width } = Dimensions.get("window");

interface SocialPost {
  id: string;
  platform: "instagram" | "facebook" | "threads";
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
  platformIcon: any;
}

const mockPosts: SocialPost[] = [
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

export default function HomeScreen() {
  const renderPost = (post: SocialPost) => {
    const PlatformIcon = post.platformIcon;
    
    return (
      <View key={post.id} style={styles.postCard}>
        <View style={styles.postHeader}>
          <View style={styles.platformInfo}>
            <PlatformIcon color="#8B5CF6" size={20} />
            <Text style={styles.platformText}>{post.platform}</Text>
            <Text style={styles.timestamp}>{post.timestamp}</Text>
          </View>
        </View>
        
        <Text style={styles.postContent}>{post.content}</Text>
        
        {post.image && (
          <Image source={{ uri: post.image }} style={styles.postImage} />
        )}
        
        <View style={styles.postActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Heart color="#EC4899" size={20} />
            <Text style={styles.actionText}>{post.likes}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <MessageCircle color="#3B82F6" size={20} />
            <Text style={styles.actionText}>{post.comments}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Share color="#6B7280" size={20} />
          </TouchableOpacity>
        </View>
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
          <Text style={styles.headerTitle}>Latest Posts</Text>
          <Text style={styles.headerSubtitle}>Stay connected with my journey</Text>
        </View>
        
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {mockPosts.map(renderPost)}
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Follow me on social media for more updates!</Text>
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
  postCard: {
    backgroundColor: "#1F2937",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#374151",
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  platformInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  platformText: {
    color: "#8B5CF6",
    fontWeight: "600",
    marginLeft: 8,
    textTransform: "capitalize",
  },
  timestamp: {
    color: "#6B7280",
    fontSize: 14,
    marginLeft: 8,
  },
  postContent: {
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 12,
  },
  postImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginBottom: 12,
  },
  postActions: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#374151",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 24,
  },
  actionText: {
    color: "#9CA3AF",
    marginLeft: 6,
    fontSize: 14,
    fontWeight: "500",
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