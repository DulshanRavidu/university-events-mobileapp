import AsyncStorage from '@react-native-async-storage/async-storage';
import { restoreAuth } from '../store/slices/authSlice';
import { Event } from '../store/slices/eventsSlice';
import { loadFavorites } from '../store/slices/favoritesSlice';
import { loadRegistrations, Registration } from '../store/slices/registrationsSlice';
import { loadTheme } from '../store/slices/themeSlice';
import { store } from '../store/store';

export const initializeApp = async () => {
  try {
    // Restore authentication
    const token = await AsyncStorage.getItem('authToken');
    const userStr = await AsyncStorage.getItem('user');
    
    if (token && userStr) {
      const user = JSON.parse(userStr);
      store.dispatch(restoreAuth({ user, token }));
    }

    // Restore favorites
    const favoritesStr = await AsyncStorage.getItem('@favorites');
    if (favoritesStr) {
      const favorites: Event[] = JSON.parse(favoritesStr);
      store.dispatch(loadFavorites(favorites));
    }

    // Restore registrations
    const registrationsStr = await AsyncStorage.getItem('@event_registrations');
    if (registrationsStr) {
      const registrations: Registration[] = JSON.parse(registrationsStr);
      store.dispatch(loadRegistrations(registrations));
    }

    // Restore theme
    const theme = await AsyncStorage.getItem('@themeMode');
    if (theme) {
      store.dispatch(loadTheme(theme as 'light' | 'dark'));
    }
  } catch (error) {
    console.error('Error initializing app:', error);
  }
};






