# Task 11: Redux is HERE!

The App component now relies on Redux instead of local state:

- `useReducer` and `appReducer` are removed (`src/appReducer.js` deleted)
- No more prop-based handlers (`logIn`, `logOut`, `handleDisplayDrawer`, `handleHideDrawer`, `markNotificationAsRead`)
- `isLoggedIn` is read from the `auth` slice with `useSelector`
- `fetchNotifications` is dispatched when the component mounts, `fetchCourses` only when the user is logged in
- `Login` or `CourseList` is rendered depending on `isLoggedIn`
- `src/main.jsx` wraps the App with the Redux `Provider` and passes the store

Tests: every component is tested in isolation with a Redux store (`configureStore`) and the API requests are mocked with `jest-mock-axios`
(App, Login, Footer, Header, CourseList, Notifications, CourseListRow, NotificationItem, BodySection, BodySectionWithMarginBottom).
