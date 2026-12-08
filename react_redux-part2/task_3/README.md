# Task 3: Memoized selector

Filter the notifications by type (urgent / default) with a Redux memoized selector.

- `public/notifications.json`: new notifications data (`id`, `author`, `context`)
- `src/features/notifications/notificationsSlice.js`: `fetchNotifications` keeps the unread notifications only (`context.isRead === false`) and returns `id`, `type`, `isRead` and `value`
- `src/features/selectors/notificationSelector.js`: `getFilteredNotifications` built with `createSelector` from the notifications array and a filter argument (`all`, `urgent` or `default`); `notificationsSelector.js` re-exports it
- `src/components/Notifications/Notifications.jsx`: `currentFilter` state (`all` by default), `filteredNotifications` from the selector, `handleSetFilterUrgent` / `handleSetFilterDefault` wired to the ‼️ and ?? buttons (clicking the active filter again shows all)
- `src/components/NotificationItem/NotificationItem.jsx`: explicit `type`, `value`, `id` props, inline red / blue color, `data-notification-type`, click calls `markAsRead(id)`, no more `html` prop
