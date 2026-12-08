import { createSelector } from '@reduxjs/toolkit';

const EMPTY_NOTIFICATIONS = [];

export const selectNotifications = (state) => {
  if (Array.isArray(state.notifications)) return state.notifications;
  return state.notifications?.notifications ?? EMPTY_NOTIFICATIONS;
};

const selectFilter = (state, filter = 'all') => filter;

export const getFilteredNotifications = createSelector(
  [selectNotifications, selectFilter],
  (notifications, filter) => {
    if (filter === 'all') {
      return notifications;
    }
    return notifications.filter((notification) => notification.type === filter);
  },
);
