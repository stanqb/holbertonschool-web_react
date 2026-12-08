# React Redux - Part 2
 
## Description
 
This project improves the Redux-based Holberton dashboard built in `react_redux-part1`, with a focus on performance and user experience:
 
- UI visibility (the notifications drawer) is moved out of the Redux store and handled with a DOM reference and Aphrodite styles, to avoid unnecessary re-renders
- A loading state is displayed while notifications are fetched
- Courses can be selected and unselected with checkboxes, and the selection is stored in Redux
- Notifications can be filtered by type (urgent / default) with a memoized selector built with `createSelector`
 
## Learning Objectives
 
At the end of this project, you should be able to explain, without the help of Google:
 
- Why mixing UI state and API data in the same slice can trigger unnecessary re-renders
- How to use `useRef` to act on a DOM element without re-rendering a component
- How to handle the `pending`, `fulfilled` and `rejected` states of an async thunk
- How to update a single item of an array in a slice with reducer actions
- What a memoized selector is and how to create one with `createSelector`
- How to combine Redux state with local component state (`useState`)
- How to test slices, selectors and connected components with Jest, React Testing Library and mocked API requests
 
## Requirements
 
- All files are interpreted/compiled on Ubuntu 20.04 LTS using `node 20.x.x` and `npm 10.x.x`
- Allowed editors: `vi`, `vim`, `emacs`, `Visual Studio Code`
- All files end with a new line
- A `README.md` file at the root of the project folder and in each task folder is mandatory
- Jest installed globally: `npm install -g jest@29.7.0`
- Packages: `@reduxjs/toolkit`, `react-redux`, `aphrodite`, `jest-mock-axios` (dev), `axios-mock-adapter` (dev)
- All unit tests pass, no console warnings or errors, no lint errors
 
## Tasks
 
| # | Summary | Main files |
|---|---------|------------|
| 0 | Now You See ME: remove `displayDrawer`, `showDrawer` and `hideDrawer` from the notifications slice; toggle the drawer with a `useRef` (`DrawerRef`) and the Aphrodite `visible` style in `handleToggleDrawer` | `task_0/dashboard/src/features/notifications/notificationsSlice.js`, `task_0/dashboard/src/components/Notifications/Notifications.jsx`, `Notifications.spec.js` |
| 1 | Loading state: `loading` property handled on `pending` / `fulfilled` / `rejected`, `Loading...` indicator in the drawer | `task_1/dashboard/src/features/notifications/notificationsSlice.js`, `task_1/dashboard/src/components/Notifications/Notifications.jsx`, `Notifications.spec.js` |
| 2 | Course selection: `isSelected` on fetched courses, `selectCourse` / `unSelectCourse` actions, `onChangeRow` in CourseList, checkbox in CourseListRow | `task_2/dashboard/src/features/courses/coursesSlice.js`, `task_2/dashboard/src/pages/CourseList/CourseList.jsx`, `task_2/dashboard/src/pages/CourseList/CourseListRow/CourseListRow.jsx` and their specs |
| 3 | Memoized selector: unread notifications mapped in `fetchNotifications`, `getFilteredNotifications` built with `createSelector`, urgent / default filter buttons, simplified `NotificationItem` | `task_3/dashboard/src/features/notifications/notificationsSlice.js`, `task_3/dashboard/src/features/selectors/notificationsSelector.js`, `Notifications.jsx`, `NotificationItem.jsx` and their specs |
 
## Usage
 
```bash
cd task_N/dashboard
npm install
npm run dev     # start the Vite development server
npm test        # run the unit tests (Jest + React Testing Library)
npm run lint    # run ESLint
```
 
## Repository
 
- GitHub repository: `holbertonschool-web_react`
- Directory: `react_redux-part2`
 
## Author
 
Stan Queuniez — Holberton School