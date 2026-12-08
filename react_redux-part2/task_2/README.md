# Task 2: Implement Course Selection

Logged-in users can select and unselect courses in the courses table.

`src/features/courses/coursesSlice.js`:

- Every fetched course gets `isSelected: false` when `fetchCourses` is fulfilled
- `selectCourse(id)` sets `isSelected` to `true`, `unSelectCourse(id)` sets it to `false`

`src/pages/CourseList/CourseList.jsx`:

- `onChangeRow(id, checked)` dispatches `selectCourse` when `checked` is `true`, `unSelectCourse` otherwise

`src/pages/CourseList/CourseListRow/CourseListRow.jsx`:

- Each course row has a checkbox calling `onChangeRow(id, checked)`

Tests: `axios-mock-adapter` is installed and used in `CourseList.spec.js`.
Jest maps `axios` to `axiosTestDouble.js`: it is the `jest-mock-axios` object, and it routes requests through the real `axios`
when a test installs `axios-mock-adapter`, so both mocking styles work.
