# Task 1: Authentication Slice

`src/features/auth/authSlice.js` creates the `auth` slice with Redux Toolkit `createSlice`:

- Initial state: `user` (`email`, `password` as empty strings) and `isLoggedIn` set to `false`
- `login` reducer: stores the email and password from the action payload and sets `isLoggedIn` to `true`
- `logout` reducer: resets the email and password and sets `isLoggedIn` to `false` (no payload)

The reducer is the default export, `login` and `logout` are named exports.

Tests: `src/features/tests/authSlice.spec.js` (initial state, login, logout), using `jest-mock-axios`.
