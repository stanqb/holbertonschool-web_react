# Task 6: Synchronize Header with Redux store

`src/components/Header/Header.jsx` no longer receives `user` and `logOut` as props:

- `isLoggedIn` and `user` are read from the `auth` slice with `useSelector`
- `handleLogout` dispatches the `logout` action with `useDispatch`
- The logout section (`#logoutSection`) is rendered only when `isLoggedIn` is `true`

`Header.spec.js` renders the Header inside a Redux `Provider` with a store built from `rootReducer`.

Note: as stated in the project, the App fails to render and the App tests fail until task 11 (the App still uses `useReducer` and is not wrapped in a `Provider` yet).
