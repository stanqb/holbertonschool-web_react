# Task 1: Loading state

Display a loading indicator while the notifications are fetched.

`src/features/notifications/notificationsSlice.js`:

- New `loading` property, `false` by default
- `extraReducers` handle the `fetchNotifications` thunk: `loading` is `true` when the request is `pending`, `false` when it is `fulfilled` or `rejected`

`src/components/Notifications/Notifications.jsx`:

- `Loading...` is displayed while the data is being fetched
- The notifications list (or the empty message) is rendered only once the request is over

Tests cover the pending, fulfilled and rejected cases in the slice and in the component.
