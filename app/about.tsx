import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';

export default function AboutScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  const appInfo = [
    { label: 'Version', value: '1.0.0' },
    { label: 'Last Updated', value: 'November 2025' },
    { label: 'Platform', value: 'iOS, Android, Web' },
    { label: 'Developer', value: 'University Events Team' },
  ];

  const features = [
    { icon: 'calendar', title: 'Browse Events', description: 'Discover university events happening around campus' },
    { icon: 'heart', title: 'Save Favorites', description: 'Mark events you love and access them quickly' },
    { icon: 'check-circle', title: 'Register Easily', description: 'One-tap registration for all events' },
    { icon: 'bell', title: 'Get Notified', description: 'Stay updated with event reminders' },
  ];

  const styles = createStyles(colors);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.canGoBack() ? router.back() : router.replace('/(tabs)/explore')} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>About</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* App Logo Section */}
        <View style={styles.logoSection}>
          <Image 
            source={{ uri: 'https://img.freepik.com/premium-vector/luxury-crown-logo_2242-17.jpg' }}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={[styles.appName, { color: colors.text }]}>University Events</Text>
          <Text style={[styles.tagline, { color: colors.textSecondary }]}>
            Your Campus Event Companion
          </Text>
        </View>

        {/* Description */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            University Events is your one-stop solution for discovering, tracking, and registering for all campus events. 
            Stay connected with your university community and never miss an important event again.
          </Text>
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>App Information</Text>
          {appInfo.map((item, index) => (
            <View 
              key={index} 
              style={[styles.infoRow, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>{item.label}</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Key Features</Text>
          {features.map((feature, index) => (
            <View 
              key={index}
              style={[styles.featureCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={[styles.featureIcon, { backgroundColor: colors.primary + '20' }]}>
                <Feather name={feature.icon as keyof typeof Feather.glyphMap} size={24} color={colors.primary} />
              </View>
              <View style={styles.featureText}>
                <Text style={[styles.featureTitle, { color: colors.text }]}>{feature.title}</Text>
                <Text style={[styles.featureDescription, { color: colors.textSecondary }]}>
                  {feature.description}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Contact */}
        <View style={[styles.contactSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.contactTitle, { color: colors.text }]}>Get in Touch</Text>
          <Text style={[styles.contactText, { color: colors.textSecondary }]}>
            Have questions or feedback? We'd love to hear from you!
          </Text>
          <TouchableOpacity 
            style={[styles.contactButton, { backgroundColor: colors.primary }]}
            onPress={() => {}}
          >
            <Feather name="mail" size={20} color="#fff" />
            <Text style={styles.contactButtonText}>Contact Support</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Made with ❤️ for University Students
          </Text>
          <Text style={[styles.copyright, { color: colors.textSecondary }]}>
            © 2025 University Events. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      paddingTop: 60,
      borderBottomWidth: 1,
    },
    backButton: {
      width: 40,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '600',
    },
    scrollContent: {
      padding: 20,
    },
    logoSection: {
      alignItems: 'center',
      paddingVertical: 32,
    },
    logo: {
      width: 100,
      height: 100,
      borderRadius: 50,
      marginBottom: 16,
    },
    appName: {
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    tagline: {
      fontSize: 16,
      textAlign: 'center',
    },
    section: {
      marginBottom: 24,
    },
    description: {
      fontSize: 15,
      lineHeight: 24,
      padding: 20,
      borderRadius: 16,
      borderWidth: 1,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 16,
    },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      marginBottom: 8,
    },
    infoLabel: {
      fontSize: 14,
      fontWeight: '500',
    },
    infoValue: {
      fontSize: 14,
      fontWeight: '600',
    },
    featureCard: {
      flexDirection: 'row',
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      marginBottom: 12,
    },
    featureIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    featureText: {
      flex: 1,
    },
    featureTitle: {
      fontSize: 16,
      fontWeight: '600',
      marginBottom: 4,
    },
    featureDescription: {
      fontSize: 14,
      lineHeight: 20,
    },
    contactSection: {
      padding: 24,
      borderRadius: 16,
      borderWidth: 1,
      alignItems: 'center',
      marginBottom: 24,
    },
    contactTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    contactText: {
      fontSize: 14,
      textAlign: 'center',
      marginBottom: 20,
    },
    contactButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 24,
    },
    contactButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
    footer: {
      alignItems: 'center',
      paddingVertical: 20,
    },
    footerText: {
      fontSize: 14,
      marginBottom: 8,
    },
    copyright: {
      fontSize: 12,
    },
  });
