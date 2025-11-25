import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setSelectedEvent, Event } from '../../store/slices/eventsSlice';
import { toggleFavorite } from '../../store/slices/favoritesSlice';
import { useTheme } from '../../hooks/useTheme';

export default function FavoritesScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { favorites } = useAppSelector((state) => state.favorites);
  const { colors } = useTheme();

  const handleEventPress = (event: Event) => {
    dispatch(setSelectedEvent(event));
    router.push('/event-details');
  };

  const handleRemoveFavorite = (event: Event) => {
    dispatch(toggleFavorite(event));
  };

  const renderEventCard = ({ item }: { item: Event }) => {
    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={() => handleEventPress(item)}
        activeOpacity={0.7}
      >
        <Image source={{ uri: item.image }} style={styles.cardImage} />
        <View style={styles.cardContent}>
          <View style={styles.cardHeader}>
            <View style={[styles.statusBadge, { backgroundColor: colors.primary + '20' }]}>
              <Text style={[styles.statusText, { color: colors.primary }]}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => handleRemoveFavorite(item)}
              style={styles.favoriteButton}
            >
              <Ionicons name="heart" size={20} color={colors.favorite} />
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

  if (favorites.length === 0) {
    return (
      <View style={[styles.container, styles.emptyContainer, { backgroundColor: colors.background }]}>
        <Ionicons name="heart-outline" size={64} color={colors.textSecondary} />
        <Text style={[styles.emptyTitle, { color: colors.text }]}>No Favorites Yet</Text>
        <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
          Start adding events to your favorites to see them here
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>My Favorites</Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          {favorites.length} {favorites.length === 1 ? 'event' : 'events'}
        </Text>
      </View>
      <FlatList
        data={favorites}
        renderItem={renderEventCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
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
    header: {
      padding: 20,
      borderBottomWidth: 1,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    headerSubtitle: {
      fontSize: 14,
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
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 8,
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
      justifyContent: 'center',
      alignItems: 'center',
      padding: 40,
    },
    emptyTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      marginTop: 16,
      marginBottom: 8,
    },
    emptyText: {
      fontSize: 16,
      textAlign: 'center',
    },
  });

