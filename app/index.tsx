import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Mail,
  MapPin,
  ExternalLink,
  Music,
} from 'lucide-react-native';

export default function DJPortfolio() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Social Feed Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Latest Updates</Text>
          <View style={styles.feedContainer}>
            {mockSocialPosts.map((post, index) => (
              <View key={index} style={styles.postCard}>
                <View style={styles.postHeader}>
                  <View style={styles.platformIcon}>
                    <View style={[styles.platformDot, { backgroundColor: post.platform === 'instagram' ? '#E4405F' : post.platform === 'twitter' ? '#1DA1F2' : '#4267B2' }]} />
                  </View>
                  <Text style={styles.postDate}>{post.date}</Text>
                </View>
                <Text style={styles.postContent}>{post.content}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Music Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Latest Tracks</Text>
          <View style={styles.musicContainer}>
            {mockTracks.map((track, index) => (
              <TouchableOpacity key={index} style={styles.trackCard}>
                <View style={styles.trackArtwork}>
                  <Music size={30} color="#8b5cf6" />
                </View>
                <View style={styles.trackInfo}>
                  <Text style={styles.trackTitle}>{track.title}</Text>
                  <Text style={styles.trackArtist}>{track.artist}</Text>
                </View>
                <TouchableOpacity style={styles.playButton}>
                  <ExternalLink size={20} color="#00d4ff" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Upcoming Sets */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Sets</Text>
          <View style={styles.eventsContainer}>
            {mockEvents.map((event, index) => (
              <View key={index} style={styles.eventCard}>
                <View style={styles.eventDate}>
                  <Text style={styles.eventDay}>{event.day}</Text>
                  <Text style={styles.eventMonth}>{event.month}</Text>
                </View>
                <View style={styles.eventInfo}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <View style={styles.eventLocation}>
                    <MapPin size={16} color="#888" />
                    <Text style={styles.eventVenue}>{event.venue}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <View style={styles.aboutCard}>
            <Text style={styles.aboutText}>
              Electronic music producer and DJ with over 8 years of experience in the industry. 
              Specializing in progressive house, techno, and ambient soundscapes. 
              I&apos;ve performed at major festivals and clubs worldwide, bringing unique sonic experiences to dance floors everywhere.
            </Text>
          </View>
        </View>

        {/* Contact Section */}
        <View style={[styles.section, styles.lastSection]}>
          <Text style={styles.sectionTitle}>Get In Touch</Text>
          <View style={styles.contactCard}>
            <Text style={styles.contactText}>
              Ready to book me for your next event or collaborate on a project?
            </Text>
            <TouchableOpacity style={styles.contactButton}>
              <Mail size={20} color="#fff" />
              <Text style={styles.contactButtonText}>Send Message</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const mockSocialPosts = [
  {
    platform: 'instagram',
    content: 'Just dropped my latest track "Midnight Pulse" - available now on all streaming platforms! 🎵',
    date: '2 hours ago',
  },
  {
    platform: 'twitter',
    content: 'Amazing energy at last night&apos;s show in Miami! Thank you to everyone who came out 🔥',
    date: '1 day ago',
  },
  {
    platform: 'facebook',
    content: 'Working on something special in the studio. New EP coming soon... 👀',
    date: '3 days ago',
  },
];

const mockTracks = [
  { title: 'Midnight Pulse', artist: 'DJ Nexus' },
  { title: 'Neon Dreams', artist: 'DJ Nexus' },
  { title: 'Digital Horizon', artist: 'DJ Nexus ft. Luna' },
  { title: 'Bass Revolution', artist: 'DJ Nexus' },
];

const mockEvents = [
  { day: '15', month: 'MAR', title: 'Ultra Music Festival', venue: 'Miami, FL' },
  { day: '22', month: 'MAR', title: 'Club Nexus', venue: 'Los Angeles, CA' },
  { day: '05', month: 'APR', title: 'Tomorrowland', venue: 'Belgium' },
];



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 25,
  },
  lastSection: {
    paddingBottom: 50,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  feedContainer: {
    gap: 15,
  },
  postCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#00d4ff',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  platformIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  platformDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  postDate: {
    color: '#888',
    fontSize: 12,
  },
  postContent: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 20,
  },
  aboutCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 20,
  },
  aboutText: {
    color: '#ccc',
    fontSize: 16,
    lineHeight: 24,
  },
  musicContainer: {
    gap: 12,
  },
  trackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    gap: 15,
  },
  trackArtwork: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  trackArtist: {
    color: '#888',
    fontSize: 14,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 212, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventsContainer: {
    gap: 15,
  },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 20,
  },
  eventDate: {
    alignItems: 'center',
    backgroundColor: '#00d4ff',
    borderRadius: 8,
    padding: 12,
    minWidth: 60,
  },
  eventDay: {
    color: '#000',
    fontSize: 20,
    fontWeight: 'bold',
  },
  eventMonth: {
    color: '#000',
    fontSize: 12,
    fontWeight: '600',
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  eventLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  eventVenue: {
    color: '#888',
    fontSize: 14,
  },

  contactCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  contactText: {
    color: '#ccc',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#00d4ff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 10,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});