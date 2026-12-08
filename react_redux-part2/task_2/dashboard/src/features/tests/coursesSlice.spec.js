import mockAxios from 'jest-mock-axios';

jest.mock('axios', () => require('jest-mock-axios'));
import coursesReducer, { fetchCourses, selectCourse, unSelectCourse } from '../courses/coursesSlice';
import { logout } from '../auth/authSlice';

describe('coursesSlice', () => {
  const initialState = {
    courses: [],
  };

  const courses = [
    { id: 1, name: 'ES6', credit: 60 },
    { id: 2, name: 'Webpack', credit: 20 },
    { id: 3, name: 'React', credit: 40 },
  ];

  afterEach(() => {
    mockAxios.reset();
  });

  test('returns the correct initial state by default', () => {
    expect(coursesReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  test('fetches the courses data correctly', async () => {
    const dispatch = jest.fn();
    const promise = fetchCourses()(dispatch, () => ({}), undefined);

    expect(mockAxios.get).toHaveBeenCalledWith('http://localhost:5173/courses.json');
    mockAxios.mockResponse({ data: { courses } });
    await promise;

    const fulfilledAction = dispatch.mock.calls[1][0];
    expect(fulfilledAction.type).toBe(fetchCourses.fulfilled.type);
    expect(fulfilledAction.payload).toEqual(courses);
  });

  test('updates the courses array when fetchCourses is fulfilled', () => {
    const state = coursesReducer(initialState, {
      type: fetchCourses.fulfilled.type,
      payload: courses,
    });

    expect(state.courses).toEqual(courses.map((course) => ({ ...course, isSelected: false })));
  });

  test('resets the courses array to empty whenever the logout action is dispatched', () => {
    const state = coursesReducer({ courses }, logout());
    expect(state.courses).toEqual([]);
  });
});

describe('coursesSlice selection', () => {
  const fetchedState = {
    courses: [
      { id: 1, name: 'ES6', credit: 60, isSelected: false },
      { id: 2, name: 'Webpack', credit: 20, isSelected: false },
    ],
  };

  test('adds isSelected set to false to every fetched course', () => {
    const state = coursesReducer(undefined, {
      type: fetchCourses.fulfilled.type,
      payload: [{ id: 1, name: 'ES6', credit: 60 }],
    });
    expect(state.courses).toEqual([{ id: 1, name: 'ES6', credit: 60, isSelected: false }]);
  });

  test('selectCourse sets isSelected to true for the corresponding course', () => {
    const state = coursesReducer(fetchedState, selectCourse(2));
    expect(state.courses[1].isSelected).toBe(true);
    expect(state.courses[0].isSelected).toBe(false);
  });

  test('unSelectCourse sets isSelected to false for the corresponding course', () => {
    const selectedState = coursesReducer(fetchedState, selectCourse(1));
    const state = coursesReducer(selectedState, unSelectCourse(1));
    expect(state.courses[0].isSelected).toBe(false);
  });

  test('ignores an unknown course id', () => {
    const state = coursesReducer(fetchedState, selectCourse(99));
    expect(state).toEqual(fetchedState);
  });
});
