# Task 9: Synchronize Login with Redux store

`src/pages/Login/Login.jsx` no longer receives the `logIn` prop:

- `useDispatch` provides `dispatch`, and `handleLogin(email, password)` dispatches the `login` action of the `auth` slice
- `handleLogin` is passed to the `useLogin` hook as its `onLogin` callback
- `useLogin` still manages the form state and validation: the submit button starts disabled and is enabled only when both the email and the password are valid
- The form is only submitted when it is valid
- The component is still wrapped in the `WithLogging` HOC

`Login.spec.js` renders the Login inside a Redux `Provider` and checks `isLoggedIn` in the store after valid and invalid submissions.

Note: the App and its tests are fixed in task 11.
