import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadEventDetails } from '../store/slices/eventsSlice';
import { toggleFavorite } from '../store/slices/favoritesSlice';
import { registerForEvent, unregisterFromEvent } from '../store/slices/registrationsSlice';

export default function EventDetailsScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { selectedEvent, isLoading } = useAppSelector((state) => state.events);
  const { favorites } = useAppSelector((state) => state.favorites);
  const { registrations } = useAppSelector((state) => state.registrations);
  const { user } = useAppSelector((state) => state.auth);
  const { colors } = useTheme();

  useEffect(() => {
    if (selectedEvent) {
      dispatch(loadEventDetails(selectedEvent.id));
    }
  }, [selectedEvent?.id, dispatch]);

  const isFavorite = selectedEvent ? favorites.some((fav) => fav.id === selectedEvent.id) : false;
  
  const isRegistered = selectedEvent && user
    ? registrations.some(
        (reg) => reg.eventId === selectedEvent.id && reg.userId === user.id
      )
    : false;

  const handleToggleFavorite = () => {
    if (selectedEvent) {
      dispatch(toggleFavorite(selectedEvent));
    }
  };

  const handleRegisterToggle = () => {
    console.log('Register button clicked!');
    console.log('Selected Event:', selectedEvent?.title);
    console.log('User:', user?.username, 'ID:', user?.id);
    console.log('Is Registered:', isRegistered);
    
    if (!selectedEvent) return;
    
    if (!user) {
      router.push('/(auth)/login');
      return;
    }

    if (isRegistered) {
      dispatch(unregisterFromEvent({ eventId: selectedEvent.id, userId: user.id }));
    } else {
      console.log('Dispatching registerForEvent...');
      dispatch(registerForEvent({ event: selectedEvent, userId: user.id }));
      console.log('Registration dispatched');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return colors.success;
      case 'upcoming':
        return colors.primary;
      case 'popular':
        return colors.warning;
      default:
        return colors.textSecondary;
    }
  };

  const styles = createStyles(colors);

  if (isLoading || !selectedEvent) {
    return (
      <View style={[styles.container, styles.centerContent, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const statusColor = getStatusColor(selectedEvent.status);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: selectedEvent.image }} style={styles.headerImage} />
        
        <View style={[styles.content, { backgroundColor: colors.background }]}>
          <View style={styles.header}>
            <View style={styles.statusContainer}>
              <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
              <Text style={[styles.statusText, { color: statusColor }]}>
                {selectedEvent.status.charAt(0).toUpperCase() + selectedEvent.status.slice(1)}
              </Text>
            </View>
            <TouchableOpacity onPress={handleToggleFavorite} style={styles.favoriteButton}>
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite ? colors.favorite : colors.textSecondary}
              />
            </TouchableOpacity>
          </View>

          <Text style={[styles.title, { color: colors.text }]}>{selectedEvent.title}</Text>
          
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Feather name="calendar" size={20} color={colors.primary} />
              <View style={styles.infoTextContainer}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Date</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {new Date(selectedEvent.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Feather name="clock" size={20} color={colors.primary} />
              <View style={styles.infoTextContainer}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Time</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {new Date(selectedEvent.date).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Feather name="map-pin" size={20} color={colors.primary} />
              <View style={styles.infoTextContainer}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Location</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {selectedEvent.location}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Feather name="tag" size={20} color={colors.primary} />
              <View style={styles.infoTextContainer}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Category</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {selectedEvent.category}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Feather name="users" size={20} color={colors.primary} />
              <View style={styles.infoTextContainer}>
                <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Organizer</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {selectedEvent.organizer}
                </Text>
              </View>
            </View>
          </View>

          {selectedEvent.attendees && (
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Feather name="users" size={20} color={colors.primary} />
                <View style={styles.infoTextContainer}>
                  <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Attendees</Text>
                  <Text style={[styles.infoValue, { color: colors.text }]}>
                    {selectedEvent.attendees} registered
                  </Text>
                </View>
              </View>
            </View>
          )}

          <View style={[styles.section, { borderTopColor: colors.border }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>About This Event</Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>
              {selectedEvent.description}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={[
            styles.registerButton,
            { backgroundColor: isRegistered ? '#FF8C00' : colors.primary }
          ]}
          onPress={handleRegisterToggle}
        >
          <Feather
            name={isRegistered ? 'check-circle' : 'calendar'}
            size={20}
            color="#fff"
            style={styles.registerButtonIcon}
          />
          <Text style={styles.registerButtonText}>
            {isRegistered ? 'Registered - Tap to Unregister' : 'Register for Event'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    centerContent: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerImage: {
      width: '100%',
      height: 300,
      backgroundColor: colors.border,
    },
    content: {
      padding: 20,
      paddingBottom: 140,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    statusContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    statusDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      marginRight: 8,
    },
    statusText: {
      fontSize: 14,
      fontWeight: '600',
      textTransform: 'capitalize',
    },
    favoriteButton: {
      padding: 8,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 24,
      lineHeight: 36,
    },
    infoRow: {
      marginBottom: 20,
    },
    infoItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    infoTextContainer: {
      marginLeft: 12,
      flex: 1,
    },
    infoLabel: {
      fontSize: 12,
      marginBottom: 4,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    infoValue: {
      fontSize: 16,
      fontWeight: '500',
    },
    section: {
      marginTop: 24,
      paddingTop: 24,
      borderTopWidth: 1,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 12,
    },
    description: {
      fontSize: 16,
      lineHeight: 24,
    },
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: 20,
      paddingBottom: 40,
      borderTopWidth: 1,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 5,
    },
    registerButton: {
      borderRadius: 12,
      height: 50,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    registerButtonIcon: {
      marginRight: 8,
    },
    registerButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
  });

