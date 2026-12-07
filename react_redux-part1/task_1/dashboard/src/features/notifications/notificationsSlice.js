import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { getLatestNotification } from '../../utils/utils';

const initialState = {
  notifications: [],
  displayDrawer: true,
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
    showDrawer: (state) => {
      state.displayDrawer = true;
    },
    hideDrawer: (state) => {
      state.displayDrawer = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchNotifications.fulfilled, (state, action) => {
      state.notifications = action.payload;
    });
  },
});

export const { markNotificationAsRead, showDrawer, hideDrawer } = notificationsSlice.actions;

export default notificationsSlice.reducer;
