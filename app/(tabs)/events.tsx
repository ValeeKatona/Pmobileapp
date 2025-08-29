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
import { Calendar, MapPin, Clock, Users, ExternalLink } from "lucide-react-native";

const { width } = Dimensions.get("window");

interface Event {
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

const mockEvents: Event[] = [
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
  {
    id: "3",
    title: "Underground Vibes",
    venue: "The Basement",
    location: "New York, NY",
    date: "2024-03-10",
    time: "11:00 PM",
    attendees: 500,
    ticketUrl: "https://tickets.example.com",
    status: "upcoming",
  },
  {
    id: "4",
    title: "Sunset Beach Party",
    venue: "Ocean View Resort",
    location: "San Diego, CA",
    date: "2024-01-20",
    time: "6:00 PM",
    attendees: 800,
    status: "past",
  },
  {
    id: "5",
    title: "New Year's Eve Bash",
    venue: "Grand Ballroom",
    location: "Las Vegas, NV",
    date: "2023-12-31",
    time: "9:00 PM",
    attendees: 2000,
    status: "past",
  },
];

export default function EventsScreen() {
  const upcomingEvents = mockEvents.filter(event => event.status === "upcoming");
  const pastEvents = mockEvents.filter(event => event.status === "past");

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  const renderEvent = (event: Event, isUpcoming: boolean = true) => {
    return (
      <View key={event.id} style={styles.eventCard}>
        <LinearGradient
          colors={isUpcoming ? ["#8B5CF6", "#3B82F6"] : ["#374151", "#4B5563"]}
          style={styles.eventGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.eventHeader}>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <Text style={styles.eventVenue}>{event.venue}</Text>
          </View>
          
          <View style={styles.eventDetails}>
            <View style={styles.detailRow}>
              <Calendar color="#E5E7EB" size={16} />
              <Text style={styles.detailText}>{formatDate(event.date)}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Clock color="#E5E7EB" size={16} />
              <Text style={styles.detailText}>{event.time}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <MapPin color="#E5E7EB" size={16} />
              <Text style={styles.detailText}>{event.location}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Users color="#E5E7EB" size={16} />
              <Text style={styles.detailText}>{formatNumber(event.attendees)} attendees</Text>
            </View>
          </View>
          
          {isUpcoming && event.ticketUrl && (
            <TouchableOpacity style={styles.ticketButton}>
              <ExternalLink color="#FFFFFF" size={16} />
              <Text style={styles.ticketButtonText}>Get Tickets</Text>
            </TouchableOpacity>
          )}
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
          <Text style={styles.headerTitle}>Events</Text>
          <Text style={styles.headerSubtitle}>Catch me live at these shows</Text>
        </View>
        
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Shows</Text>
            {upcomingEvents.map(event => renderEvent(event, true))}
          </View>
          
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Past Events</Text>
            {pastEvents.map(event => renderEvent(event, false))}
          </View>
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Want me to play at your event? Get in touch!</Text>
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  eventCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: "hidden",
  },
  eventGradient: {
    padding: 20,
  },
  eventHeader: {
    marginBottom: 16,
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  eventVenue: {
    fontSize: 16,
    color: "#E5E7EB",
  },
  eventDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: "#E5E7EB",
    marginLeft: 8,
  },
  ticketButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  ticketButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    marginLeft: 8,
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