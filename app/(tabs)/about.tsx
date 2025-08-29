import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Linking,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { 
  Instagram, 
  Facebook, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  Music,
  Award,
  Users
} from "lucide-react-native";

interface ContactMethod {
  icon: any;
  label: string;
  value: string;
  action: () => void;
  color: string;
}

interface Stat {
  icon: any;
  label: string;
  value: string;
  color: string;
}

export default function AboutScreen() {
  const contactMethods: ContactMethod[] = [
    {
      icon: Mail,
      label: "Email",
      value: "booking@djname.com",
      action: () => Linking.openURL("mailto:booking@djname.com"),
      color: "#3B82F6",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      action: () => Linking.openURL("tel:+15551234567"),
      color: "#10B981",
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@djname",
      action: () => Linking.openURL("https://instagram.com/djname"),
      color: "#EC4899",
    },
    {
      icon: Facebook,
      label: "Facebook",
      value: "DJ Name",
      action: () => Linking.openURL("https://facebook.com/djname"),
      color: "#1877F2",
    },
  ];

  const stats: Stat[] = [
    {
      icon: Music,
      label: "Tracks Released",
      value: "50+",
      color: "#8B5CF6",
    },
    {
      icon: Users,
      label: "Monthly Listeners",
      value: "25K",
      color: "#3B82F6",
    },
    {
      icon: Award,
      label: "Years Experience",
      value: "8",
      color: "#EC4899",
    },
    {
      icon: MapPin,
      label: "Cities Played",
      value: "15",
      color: "#10B981",
    },
  ];

  const renderContactMethod = (method: ContactMethod) => {
    const IconComponent = method.icon;
    
    return (
      <TouchableOpacity
        key={method.label}
        style={styles.contactCard}
        onPress={method.action}
      >
        <View style={[styles.contactIcon, { backgroundColor: method.color }]}>
          <IconComponent color="#FFFFFF" size={24} />
        </View>
        <View style={styles.contactInfo}>
          <Text style={styles.contactLabel}>{method.label}</Text>
          <Text style={styles.contactValue}>{method.value}</Text>
        </View>
        <ExternalLink color="#6B7280" size={20} />
      </TouchableOpacity>
    );
  };

  const renderStat = (stat: Stat) => {
    const IconComponent = stat.icon;
    
    return (
      <View key={stat.label} style={styles.statCard}>
        <LinearGradient
          colors={[stat.color, stat.color + "80"]}
          style={styles.statGradient}
        >
          <IconComponent color="#FFFFFF" size={24} />
          <Text style={styles.statValue}>{stat.value}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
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
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.profileSection}>
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=face" }}
              style={styles.profileImage}
            />
            <Text style={styles.profileName}>DJ Name</Text>
            <Text style={styles.profileTitle}>Electronic Music Producer & DJ</Text>
            <Text style={styles.profileLocation}>Based in Los Angeles, CA</Text>
          </View>

          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Stats</Text>
            <View style={styles.statsGrid}>
              {stats.map(renderStat)}
            </View>
          </View>

          <View style={styles.bioSection}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.bioText}>
              Passionate electronic music producer and DJ with over 8 years of experience in the industry. 
              I specialize in deep house, progressive house, and techno, creating immersive soundscapes that 
              connect with audiences worldwide.
            </Text>
            <Text style={styles.bioText}>
              My journey started in underground clubs, and I've since performed at major festivals and venues 
              across the country. When I'm not performing, you'll find me in the studio crafting new sounds 
              and pushing the boundaries of electronic music.
            </Text>
          </View>

          <View style={styles.contactSection}>
            <Text style={styles.sectionTitle}>Get In Touch</Text>
            <Text style={styles.contactDescription}>
              Ready to book me for your next event? Let's create an unforgettable experience together.
            </Text>
            {contactMethods.map(renderContactMethod)}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  profileSection: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    borderWidth: 4,
    borderColor: "#8B5CF6",
  },
  profileName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  profileTitle: {
    fontSize: 16,
    color: "#8B5CF6",
    marginBottom: 8,
  },
  profileLocation: {
    fontSize: 14,
    color: "#9CA3AF",
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statCard: {
    width: "48%",
    marginBottom: 12,
    borderRadius: 12,
    overflow: "hidden",
  },
  statGradient: {
    padding: 16,
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#E5E7EB",
    textAlign: "center",
  },
  bioSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  bioText: {
    fontSize: 16,
    color: "#D1D5DB",
    lineHeight: 24,
    marginBottom: 16,
  },
  contactSection: {
    paddingHorizontal: 20,
  },
  contactDescription: {
    fontSize: 16,
    color: "#9CA3AF",
    marginBottom: 20,
    textAlign: "center",
  },
  contactCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1F2937",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#374151",
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 14,
    color: "#9CA3AF",
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 16,
    color: "#FFFFFF",
    fontWeight: "500",
  },
});