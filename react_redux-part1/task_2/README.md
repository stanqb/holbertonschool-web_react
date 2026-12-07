# Tasks 4 and 5: Root reducer and store

## Task 4: Root reducer

`src/app/rootReducer.js` combines the slices with Redux Toolkit `combineReducers`, so that each slice of state is nested under its own key:

- `auth`: state managed by `authReducer`
- `notifications`: state managed by `notificationsReducer`
- `courses`: state managed by `coursesReducer`

`rootReducer` is the default export.
