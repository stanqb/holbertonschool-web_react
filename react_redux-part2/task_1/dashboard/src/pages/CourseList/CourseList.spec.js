import {
  render, screen, act, cleanup,
} from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import mockAxios from 'jest-mock-axios';
import rootReducer from '../../app/rootReducer';
import { fetchCourses } from '../../features/courses/coursesSlice';
import { login, logout } from '../../features/auth/authSlice';
import CourseList from './CourseList';

const coursesList = [
  { id: 1, name: 'ES6', credit: 60 },
  { id: 2, name: 'Webpack', credit: 20 },
  { id: 3, name: 'React', credit: 40 },
];

const createStore = () => configureStore({ reducer: rootReducer });

const renderWithStore = (store) => render(
  <Provider store={store}>
    <CourseList />
  </Provider>,
);

const loadCourses = async (store) => {
  const request = store.dispatch(fetchCourses());
  mockAxios.mockResponse({ data: { courses: coursesList } });
  await request;
};

describe('CourseList component with Redux', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    mockAxios.reset();
    logSpy.mockRestore();
  });

  test('renders 1 row with the empty message when there are no courses', () => {
    renderWithStore(createStore());
    expect(screen.getAllByRole('row')).toHaveLength(1);
    expect(screen.getByText('No course available yet')).toBeInTheDocument();
  });

  test('displays the courses list fetched with fetchCourses', async () => {
    const store = createStore();
    await loadCourses(store);
    renderWithStore(store);

    expect(mockAxios.get).toHaveBeenCalledWith('http://localhost:5173/courses.json');
    expect(screen.getAllByRole('row')).toHaveLength(5);
    expect(screen.getByText('ES6')).toBeInTheDocument();
    expect(screen.getByText('Webpack')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
  });

  test('resets the courses array when the logout action is dispatched', async () => {
    const store = createStore();
    store.dispatch(login({ email: 'user@holberton.com', password: 'longpassword' }));
    await loadCourses(store);
    renderWithStore(store);
    expect(screen.getAllByRole('row')).toHaveLength(5);

    act(() => {
      store.dispatch(logout());
    });

    expect(store.getState().courses.courses).toEqual([]);
    expect(screen.getAllByRole('row')).toHaveLength(1);
    expect(screen.getByText('No course available yet')).toBeInTheDocument();
  });

  test('stays wrapped in the WithLogging HOC', () => {
    renderWithStore(createStore());
    expect(logSpy).toHaveBeenCalledWith('Component CourseList is mounted');
  });
});
