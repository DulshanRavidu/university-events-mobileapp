import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchEvents, fetchEventDetails } from '../../services/api';

export interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  location: string;
  category: string;
  status: 'active' | 'upcoming' | 'popular' | 'past';
  organizer: string;
  attendees?: number;
}

interface EventsState {
  events: Event[];
  selectedEvent: Event | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: EventsState = {
  events: [],
  selectedEvent: null,
  isLoading: false,
  error: null,
};

export const loadEvents = createAsyncThunk('events/loadEvents', async () => {
  const response = await fetchEvents();
  return response;
});

export const loadEventDetails = createAsyncThunk(
  'events/loadEventDetails',
  async (eventId: string) => {
    const response = await fetchEventDetails(eventId);
    return response;
  }
);

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setSelectedEvent: (state, action: PayloadAction<Event | null>) => {
      state.selectedEvent = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadEvents.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadEvents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.events = action.payload;
      })
      .addCase(loadEvents.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to load events';
      })
      .addCase(loadEventDetails.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadEventDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedEvent = action.payload;
      })
      .addCase(loadEventDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to load event details';
      });
  },
});

export const { setSelectedEvent, clearError } = eventsSlice.actions;
export default eventsSlice.reducer;






