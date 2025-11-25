import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  profileImage?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        // Only mark authenticated when we have a non-empty token
        state.isAuthenticated = !!action.payload.token;
        state.isLoading = false;
        if (action.payload.token) {
          AsyncStorage.setItem('authToken', action.payload.token);
        }
        AsyncStorage.setItem('user', JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      AsyncStorage.removeItem('authToken');
      AsyncStorage.removeItem('user');
    },
    restoreAuth: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    updateProfile: (state, action: PayloadAction<{ name?: string; email?: string; profileImage?: string }>) => {
      if (state.user) {
        if (action.payload.name !== undefined) {
          state.user.name = action.payload.name;
        }
        if (action.payload.email !== undefined) {
          state.user.email = action.payload.email;
        }
        if (action.payload.profileImage !== undefined) {
          state.user.profileImage = action.payload.profileImage;
        }
        AsyncStorage.setItem('user', JSON.stringify(state.user));
      }
    },
  },
});

export const { setLoading, loginSuccess, logout, restoreAuth, updateProfile } = authSlice.actions;
export default authSlice.reducer;






