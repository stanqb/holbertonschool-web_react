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
The global `axios` to `jest-mock-axios` mapping was removed from the Jest config so that `axios-mock-adapter` can work with the real `axios`; specs using `jest-mock-axios` mock `axios` themselves with `jest.mock`.
