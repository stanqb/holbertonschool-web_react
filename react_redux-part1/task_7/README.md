# Task 10: Synchronize Notifications with Redux store

`src/components/Notifications/Notifications.jsx` no longer receives any props:

- `notifications` and `displayDrawer` are read from the `notifications` slice with `useSelector`
- The `handleDisplayDrawer`, `handleHideDrawer` and `markNotificationAsRead` handlers moved from the App to this component
- They dispatch the `showDrawer`, `hideDrawer` and `markNotificationAsRead` actions with `useDispatch`
- `markNotificationAsRead` is dispatched with the id of the clicked notification

`Notifications.spec.js` and `NotificationItem.spec.js` render the component inside a Redux `Provider`; the `fetchNotifications` request is mocked with `jest-mock-axios`.

Note: the App and its tests are fixed in task 11.
