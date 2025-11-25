import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Event } from './eventsSlice';

interface FavoritesState {
  favorites: Event[];
  isLoading: boolean;
}

const initialState: FavoritesState = {
  favorites: [],
  isLoading: false,
};

const FAVORITES_KEY = '@favorites';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavorites: (state, action: PayloadAction<Event[]>) => {
      state.favorites = action.payload;
    },
    addFavorite: (state, action: PayloadAction<Event>) => {
      if (!state.favorites.find((fav) => fav.id === action.payload.id)) {
        state.favorites.push(action.payload);
        AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter((fav) => fav.id !== action.payload);
      AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
    },
    toggleFavorite: (state, action: PayloadAction<Event>) => {
      const index = state.favorites.findIndex((fav) => fav.id === action.payload.id);
      if (index >= 0) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(action.payload);
      }
      AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
    },
    loadFavorites: (state, action: PayloadAction<Event[]>) => {
      state.favorites = action.payload;
    },
  },
});

export const { setFavorites, addFavorite, removeFavorite, toggleFavorite, loadFavorites } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;






