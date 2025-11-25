import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Event } from './eventsSlice';

export interface Registration {
  eventId: string;
  userId: string;
  registeredAt: string;
  event: Event;
}

interface RegistrationsState {
  registrations: Registration[];
  isLoading: boolean;
  error: string | null;
}

const initialState: RegistrationsState = {
  registrations: [],
  isLoading: false,
  error: null,
};

const REGISTRATIONS_STORAGE_KEY = '@event_registrations';

const registrationsSlice = createSlice({
  name: 'registrations',
  initialState,
  reducers: {
    registerForEvent: (state, action: PayloadAction<{ event: Event; userId: string }>) => {
      const { event, userId } = action.payload;
      
      console.log('Registering for event:', event.title, 'User:', userId);
      
      // Check if already registered
      const alreadyRegistered = state.registrations.some(
        (reg) => reg.eventId === event.id && reg.userId === userId
      );

      if (!alreadyRegistered) {
        const registration: Registration = {
          eventId: event.id,
          userId,
          registeredAt: new Date().toISOString(),
          event,
        };
        state.registrations.push(registration);
        
        console.log('Registration added. Total registrations:', state.registrations.length);
        
        // Save to AsyncStorage
        AsyncStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(state.registrations));
      } else {
        console.log('Already registered for this event');
      }
    },
    unregisterFromEvent: (state, action: PayloadAction<{ eventId: string; userId: string }>) => {
      const { eventId, userId } = action.payload;
      state.registrations = state.registrations.filter(
        (reg) => !(reg.eventId === eventId && reg.userId === userId)
      );
      
      // Save to AsyncStorage
      AsyncStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(state.registrations));
    },
    loadRegistrations: (state, action: PayloadAction<Registration[]>) => {
      state.registrations = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  registerForEvent,
  unregisterFromEvent,
  loadRegistrations,
  setLoading,
  setError,
} = registrationsSlice.actions;

export default registrationsSlice.reducer;
