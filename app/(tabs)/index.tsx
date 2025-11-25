import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Image,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Chatbot from '../../components/Chatbot';
import { useTheme } from '../../hooks/useTheme';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { Event, loadEvents, setSelectedEvent } from '../../store/slices/eventsSlice';
import { toggleFavorite } from '../../store/slices/favoritesSlice';

export default function HomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { events, isLoading } = useAppSelector((state) => state.events);
  const { favorites } = useAppSelector((state) => state.favorites);
  const { user } = useAppSelector((state) => state.auth);
  const { colors } = useTheme();

  useEffect(() => {
    dispatch(loadEvents());
  }, [dispatch]);

  const handleEventPress = (event: Event) => {
    dispatch(setSelectedEvent(event));
    router.push('/event-details');
  };

  const handleFavoritePress = (event: Event) => {
    dispatch(toggleFavorite(event));
  };

  const isFavorite = (eventId: string) => {
    return favorites.some((fav) => fav.id === eventId);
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

  const renderEventCard = ({ item }: { item: Event }) => {
    const favorite = isFavorite(item.id);
    const statusColor = getStatusColor(item.status);

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={() => handleEventPress(item)}
        activeOpacity={0.7}
      >
        <Image source={{ uri: item.image }} style={styles.cardImage} />
        <View style={styles.cardContent}>
          <View style={styles.cardHeader}>
            <View style={styles.statusBadge}>
              <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
              <Text style={[styles.statusText, { color: statusColor }]}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => handleFavoritePress(item)}
              style={styles.favoriteButton}
            >
              <Ionicons
                name={favorite ? 'heart' : 'heart-outline'}
                size={20}
                color={favorite ? colors.favorite : colors.textSecondary}
              />
            </TouchableOpacity>
          </View>
          <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
          <Text style={[styles.cardDescription, { color: colors.textSecondary }]} numberOfLines={2}>
            {item.description}
          </Text>
          <View style={styles.cardFooter}>
            <View style={styles.cardInfo}>
              <Feather name="calendar" size={14} color={colors.textSecondary} />
              <Text style={[styles.cardInfoText, { color: colors.textSecondary }]}>
                {new Date(item.date).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.cardInfo}>
              <Feather name="map-pin" size={14} color={colors.textSecondary} />
              <Text style={[styles.cardInfoText, { color: colors.textSecondary }]}>
                {item.location}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const styles = createStyles(colors);

  if (isLoading && events.length === 0) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View>
          <Text style={[styles.greeting, { color: '#FF8C00' }]}>Welcome back,</Text>
          <Text style={[styles.userName, { color: colors.text }]}>
            {user?.name || user?.username || 'User'}
          </Text>
        </View>
        <Image 
          source={{ uri: 'https://img.freepik.com/premium-vector/luxury-crown-logo_2242-17.jpg' }}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <FlatList
        data={events}
        renderItem={renderEventCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={() => dispatch(loadEvents())}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="calendar" size={64} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No events available
            </Text>
          </View>
        }
      />
      <Chatbot />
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
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      borderBottomWidth: 1,
    },
    greeting: {
      fontSize: 14,
    },
    userName: {
      fontSize: 20,
      fontWeight: 'bold',
      marginTop: 4,
    },
    logo: {
      width: 50,
      height: 50,
      borderRadius: 25,
    },
    listContent: {
      padding: 16,
    },
    card: {
      borderRadius: 16,
      marginBottom: 16,
      overflow: 'hidden',
      borderWidth: 1,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cardImage: {
      width: '100%',
      height: 200,
      backgroundColor: colors.border,
    },
    cardContent: {
      padding: 16,
    },
    cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    statusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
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
    favoriteButton: {
      padding: 4,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    cardDescription: {
      fontSize: 14,
      lineHeight: 20,
      marginBottom: 12,
    },
    cardFooter: {
      flexDirection: 'row',
      gap: 16,
    },
    cardInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    cardInfoText: {
      fontSize: 12,
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 60,
    },
    emptyText: {
      fontSize: 16,
      marginTop: 16,
    },
  });
