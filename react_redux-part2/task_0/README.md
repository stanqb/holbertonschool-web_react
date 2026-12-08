# Task 0: Now You See ME (The easy way)

Fix unnecessary re-renders of the `Notifications` component when the drawer is toggled.

`src/features/notifications/notificationsSlice.js`:

- `displayDrawer` removed from the initial state
- `showDrawer` and `hideDrawer` reducers and exports removed

`src/components/Notifications/Notifications.jsx`:

- No more `displayDrawer` logic (state access, handlers)
- `DrawerRef` (`useRef`) is attached to the notification items container
- `handleToggleDrawer` adds/removes the Aphrodite `visible` style on the DOM element, wired to the title and to the close button
- Drawer container style: `opacity: 0`, `visibility: "hidden"`; `visible` style: `opacity: 1`, `visibility: "visible"`

The component is not re-rendered when the drawer is shown or hidden (checked with a React `Profiler` in `Notifications.spec.js`).
Aphrodite style injection is suppressed in `setupTests.js` during tests.
