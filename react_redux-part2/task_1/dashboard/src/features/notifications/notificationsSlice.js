import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { getLatestNotification } from '../../utils/utils';

const initialState = {
  notifications: [],
  loading: false,
};

const API_BASE_URL = 'http://localhost:5173';
const ENDPOINTS = {
  notifications: `${API_BASE_URL}/notifications.json`,
};

export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async () => {
    const { data } = await axios.get(ENDPOINTS.notifications);
    const notifications = Array.isArray(data) ? data : (data?.notifications ?? []);

    const latestNotification = {
      id: 3,
      type: 'urgent',
      html: { __html: getLatestNotification() },
    };

    const updatedNotifications = [...notifications];
    const index = updatedNotifications.findIndex((notification) => notification.id === 3);

    if (index !== -1) {
      updatedNotifications[index] = { ...updatedNotifications[index], ...latestNotification };
    } else {
      updatedNotifications.push(latestNotification);
    }

    return updatedNotifications;
  },
);

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    markNotificationAsRead: (state, action) => {
      state.notifications = state.notifications.filter(
        (notification) => notification.id !== action.payload,
      );
      console.log(`Notification ${action.payload} has been marked as read`);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.notifications = action.payload;
        state.loading = false;
      })
      .addCase(fetchNotifications.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { markNotificationAsRead } = notificationsSlice.actions;

export default notificationsSlice.reducer;
