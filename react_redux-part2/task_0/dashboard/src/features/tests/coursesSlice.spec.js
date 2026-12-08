import mockAxios from 'jest-mock-axios';
import coursesReducer, { fetchCourses } from '../courses/coursesSlice';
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

    expect(state.courses).toEqual(courses);
  });

  test('resets the courses array to empty whenever the logout action is dispatched', () => {
    const state = coursesReducer({ courses }, logout());
    expect(state.courses).toEqual([]);
  });
});
