# Task 7: Synchronize Footer with Redux store

`src/components/Footer/Footer.jsx` no longer receives `user` as a prop:

- `isLoggedIn` is read from the `auth` slice with `useSelector`
- The copyright text is always displayed
- The "Contact us" link is rendered only when `isLoggedIn` is `true`

`Footer.spec.js` renders the Footer inside a Redux `Provider` with a store built from `rootReducer`.

Note: the App and its tests are fixed in task 11.
