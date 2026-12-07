# Task 0: Update project structure

Reorganize the dashboard `src` folder by feature to prepare the Redux migration:

- `app/`: Redux store and root reducer (empty for now)
- `features/`: `auth`, `notifications` and `courses` slices (empty for now)
- `components/`: Header, Footer, BodySection, BodySectionWithMarginBottom, HOC, NotificationItem, Notifications
- `pages/`: CourseList (with CourseListRow) and Login
- `hooks/`, `utils/`, `assets/`, `tests/`
- `App.jsx`, `appReducer.js` and `main.jsx` at the root of `src`

Packages installed: `@reduxjs/toolkit`, `react-redux`.
