import { Feather } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setSelectedEvent } from '../../store/slices/eventsSlice';

export default function MyRegistrationsScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { registrations } = useAppSelector((state) => state.registrations);
  const { user } = useAppSelector((state) => state.auth);
  const { colors } = useTheme();

  // Filter registrations for current user
  const myRegistrations = user
    ? registrations.filter((reg) => reg.userId === user.id)
    : [];

  // Log registrations on focus for debugging
  useFocusEffect(
    useCallback(() => {
      console.log('My Registrations Screen focused. Total registrations:', registrations.length);
      console.log('User registrations:', myRegistrations.length);
    }, [registrations, myRegistrations])
  );

  const handleEventPress = (registration: any) => {
    dispatch(setSelectedEvent(registration.event));
    router.push('/event-details');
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

  const renderRegistration = ({ item }: { item: any }) => {
    const statusColor = getStatusColor(item.event.status);
    
    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.card }]}
        onPress={() => handleEventPress(item)}
      >
        <Image source={{ uri: item.event.image }} style={styles.image} />
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
            <Text style={[styles.statusText, { color: statusColor }]}>
              {item.event.status.charAt(0).toUpperCase() + item.event.status.slice(1)}
            </Text>
          </View>
          
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
            {item.event.title}
          </Text>

          <View style={styles.infoRow}>
            <Feather name="calendar" size={14} color={colors.textSecondary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              {new Date(item.event.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Feather name="map-pin" size={14} color={colors.textSecondary} />
            <Text style={[styles.infoText, { color: colors.textSecondary }]} numberOfLines={1}>
              {item.event.location}
            </Text>
          </View>

          <View style={styles.footer}>
            <View style={[styles.registeredBadge, { backgroundColor: colors.success + '20' }]}>
              <Feather name="check-circle" size={14} color={colors.success} />
              <Text style={[styles.registeredText, { color: colors.success }]}>
                Registered
              </Text>
            </View>
            <Text style={[styles.registeredDate, { color: colors.textSecondary }]}>
              {new Date(item.registeredAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Feather name="calendar" size={64} color={colors.textSecondary} />
      <Text style={[styles.emptyTitle, { color: colors.text }]}>
        No Registrations Yet
      </Text>
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        You haven't registered for any events.
      </Text>
      <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
        Browse events and register to see them here!
      </Text>
      <TouchableOpacity
        style={[styles.browseButton, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/(tabs)')}
      >
        <Text style={styles.browseButtonText}>Browse Events</Text>
      </TouchableOpacity>
    </View>
  );

  const renderHeader = () => {
    if (myRegistrations.length === 0) return null;
    
    return (
      <View style={styles.headerContainer}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>My Registrations</Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          {myRegistrations.length} {myRegistrations.length === 1 ? 'event' : 'events'}
        </Text>
      </View>
    );
  };

  const styles = createStyles(colors);

  if (!user) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.emptyContainer}>
          <Feather name="log-in" size={64} color={colors.textSecondary} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Login Required</Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Please login to view your event registrations
          </Text>
          <TouchableOpacity
            style={[styles.browseButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/(auth)/login')}
          >
            <Text style={styles.browseButtonText}>Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={myRegistrations}
        renderItem={renderRegistration}
        keyExtractor={(item) => item.eventId}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    listContent: {
      padding: 16,
      paddingBottom: 32,
    },
    headerContainer: {
      marginBottom: 16,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    headerSubtitle: {
      fontSize: 14,
    },
    card: {
      borderRadius: 12,
      marginBottom: 16,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    image: {
      width: '100%',
      height: 180,
      backgroundColor: colors.border,
    },
    content: {
      padding: 16,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: 6,
    },
    statusText: {
      fontSize: 12,
      fontWeight: '600',
      textTransform: 'capitalize',
    },
    title: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 12,
      lineHeight: 24,
    },
    infoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 6,
    },
    infoText: {
      fontSize: 14,
      marginLeft: 8,
      flex: 1,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 12,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    registeredBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
    },
    registeredText: {
      fontSize: 12,
      fontWeight: '600',
      marginLeft: 4,
    },
    registeredDate: {
      fontSize: 12,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
      paddingTop: 100,
    },
    emptyTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      marginTop: 24,
      marginBottom: 8,
    },
    emptyText: {
      fontSize: 16,
      textAlign: 'center',
      marginBottom: 4,
    },
    browseButton: {
      marginTop: 24,
      paddingHorizontal: 32,
      paddingVertical: 12,
      borderRadius: 8,
    },
    browseButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
  });
