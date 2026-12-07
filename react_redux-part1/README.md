# React Redux - Part 1

## Description

This project migrates the Holberton dashboard application from React local state (`useState` / `useReducer` with `appReducer`) to a centralized **Redux** store built with **Redux Toolkit** and connected with **React Redux**.

The `src` folder is reorganized by features (`app/`, `features/`, `components/`, `pages/`, `hooks/`, `utils/`). Three slices (`auth`, `notifications`, `courses`) are combined in a root reducer and served by a store. The `Header`, `Footer`, `CourseList`, `Login`, `Notifications` and `App` components then read their state with `useSelector` and update it with `useDispatch` instead of props.

## Learning Objectives

At the end of this project, you should be able to explain, without the help of Google:

- What Redux is and why a single source of truth helps manage application state
- The core Redux concepts: store, state, actions, reducers, dispatch
- How Redux Toolkit simplifies Redux with `createSlice`, `combineReducers` and `configureStore`
- How to handle asynchronous requests with `createAsyncThunk` and `extraReducers`
- How a slice can react to an action defined in another slice (courses reset on `logout`)
- How to connect React components to the store with `Provider`, `useSelector` and `useDispatch`
- How to test slices, thunks and connected components with Jest, React Testing Library, a mock store and `jest-mock-axios`

## Requirements

- All files are interpreted/compiled on Ubuntu 20.04 LTS using `node 20.x.x` and `npm 10.x.x`
- Allowed editors: `vi`, `vim`, `emacs`, `Visual Studio Code`
- All files end with a new line
- A `README.md` file at the root of the project folder and in each task folder is mandatory
- Jest installed globally: `npm install -g jest@29.7.0`
- Packages: `@reduxjs/toolkit`, `react-redux`, `jest-mock-axios` (dev)
- No console warnings or errors, no lint errors, all unit tests pass

## Tasks

| # | Summary | Main files |
|---|---------|------------|
| 0 | Update project structure: feature-based `src/` layout, install Redux Toolkit and React Redux | `task_0/dashboard/src/` |
| 1 | Authentication slice: `login` / `logout` reducers for `user` and `isLoggedIn` | `task_1/dashboard/src/features/auth/authSlice.js`, `task_1/dashboard/src/features/tests/authSlice.spec.js` |
| 2 | Notifications slice: `fetchNotifications` thunk, `markNotificationAsRead`, `showDrawer`, `hideDrawer` | `task_1/dashboard/src/features/notifications/notificationsSlice.js`, `task_1/dashboard/src/features/tests/notificationsSlice.spec.js` |
| 3 | Courses slice: `fetchCourses` thunk, reset on `logout` | `task_1/dashboard/src/features/courses/coursesSlice.js`, `task_1/dashboard/src/features/tests/coursesSlice.spec.js` |
| 4 | Root reducer combining `auth`, `notifications` and `courses` | `task_2/dashboard/src/app/rootReducer.js` |
| 5 | Redux store configured with `configureStore` | `task_2/dashboard/src/app/store.js` |
| 6 | Header synchronized with the store (`isLoggedIn`, `user`, `logout`) | `task_3/dashboard/src/components/Header/Header.jsx` |
| 7 | Footer synchronized with the store (conditional "Contact us" link) | `task_4/dashboard/src/components/Footer/Footer.jsx` |
| 8 | CourseList reads `courses` from the store, still wrapped in `WithLogging` | `task_5/dashboard/src/pages/CourseList/CourseList.jsx` |
| 9 | Login dispatches the `login` action through the `useLogin` hook | `task_6/dashboard/src/pages/Login/Login.jsx` |
| 10 | Notifications reads `notifications` / `displayDrawer` and dispatches its own actions | `task_7/dashboard/src/components/Notifications/Notifications.jsx` |
| 11 | App uses Redux (`Provider`, thunks on mount / login), `appReducer` removed, all component tests rewritten with a mock store | `task_8/dashboard/src/App.jsx`, `task_8/dashboard/src/main.jsx`, `task_8/dashboard/src/tests/App.spec.js`, component and page `*.spec.js` files |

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
- Directory: `react_redux-part1`

## Author

Stan Queuniez — Holberton School