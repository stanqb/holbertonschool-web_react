# Tasks 1 to 3: Redux slices

## Task 1: Authentication Slice

`src/features/auth/authSlice.js` creates the `auth` slice with Redux Toolkit `createSlice`:

- Initial state: `user` (`email`, `password` as empty strings) and `isLoggedIn` set to `false`
- `login` reducer: stores the email and password from the action payload and sets `isLoggedIn` to `true`
- `logout` reducer: resets the email and password and sets `isLoggedIn` to `false` (no payload)

Tests: `src/features/tests/authSlice.spec.js`.

## Task 2: Notifications Slice

`src/features/notifications/notificationsSlice.js` creates the `notifications` slice:

- Initial state: `notifications` (empty array) and `displayDrawer` set to `true`
- `fetchNotifications` async thunk (`notifications/fetchNotifications`): fetches `notifications.json` and updates the notification with id `3` using `getLatestNotification`
- `markNotificationAsRead` removes a notification by id and logs it, `showDrawer` / `hideDrawer` toggle the drawer
- `extraReducers` stores the fetched notifications when the thunk is fulfilled

Tests: `src/features/tests/notificationsSlice.spec.js` (requests mocked with `jest-mock-axios`).

## Task 3: Courses Slice

`src/features/courses/coursesSlice.js` creates the `courses` slice:

- Initial state: `courses` (empty array)
- `fetchCourses` async thunk (`courses/fetchCourses`): fetches `courses.json` and returns the courses
- `extraReducers` stores the fetched courses when the thunk is fulfilled and resets the state when the `logout` action from `authSlice` is dispatched

Tests: `src/features/tests/coursesSlice.spec.js` (requests mocked with `jest-mock-axios`).
