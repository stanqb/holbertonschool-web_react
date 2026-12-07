# Task 8: Synchronize CourseList with Redux store

`src/pages/CourseList/CourseList.jsx` no longer receives `courses` as a prop:

- The `courses` array is read from the `courses` slice with `useSelector`
- The UI is unchanged (empty message or the list of courses)
- The component is still wrapped in the `WithLogging` HOC

`CourseList.spec.js` renders the CourseList inside a Redux `Provider`, mocks the `fetchCourses` request with `jest-mock-axios` and checks the reset on `logout`.

Note: the App and its tests are fixed in task 11.
