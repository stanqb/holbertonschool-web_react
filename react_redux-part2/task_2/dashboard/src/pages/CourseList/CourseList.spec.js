import {
  render, screen, act, cleanup, fireEvent,
} from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import rootReducer from '../../app/rootReducer';
import { fetchCourses } from '../../features/courses/coursesSlice';
import { login, logout } from '../../features/auth/authSlice';
import CourseList from './CourseList';

const COURSES_URL = 'http://localhost:5173/courses.json';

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

describe('CourseList component with Redux', () => {
  let mockAxios;
  let logSpy;

  const loadCourses = async (store) => {
    mockAxios.onGet(COURSES_URL).reply(200, { courses: coursesList });
    await store.dispatch(fetchCourses());
  };

  beforeEach(() => {
    mockAxios = new MockAdapter(axios);
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    mockAxios.restore();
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

    expect(mockAxios.history.get[0].url).toBe(COURSES_URL);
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

  test('renders an unchecked checkbox for each course', async () => {
    const store = createStore();
    await loadCourses(store);
    renderWithStore(store);

    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(3);
    checkboxes.forEach((checkbox) => expect(checkbox).not.toBeChecked());
    store.getState().courses.courses.forEach((course) => expect(course.isSelected).toBe(false));
  });

  test('dispatches selectCourse when a checkbox is checked', async () => {
    const store = createStore();
    await loadCourses(store);
    renderWithStore(store);

    fireEvent.click(screen.getAllByRole('checkbox')[1]);

    expect(store.getState().courses.courses[1].isSelected).toBe(true);
    expect(store.getState().courses.courses[0].isSelected).toBe(false);
    expect(screen.getAllByRole('checkbox')[1]).toBeChecked();
  });

  test('dispatches unSelectCourse when a checkbox is unchecked', async () => {
    const store = createStore();
    await loadCourses(store);
    renderWithStore(store);

    fireEvent.click(screen.getAllByRole('checkbox')[0]);
    expect(store.getState().courses.courses[0].isSelected).toBe(true);

    fireEvent.click(screen.getAllByRole('checkbox')[0]);
    expect(store.getState().courses.courses[0].isSelected).toBe(false);
    expect(screen.getAllByRole('checkbox')[0]).not.toBeChecked();
  });
});
