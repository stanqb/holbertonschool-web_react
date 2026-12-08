import {
  render, screen, fireEvent, waitFor, cleanup,
} from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { StyleSheet, css } from 'aphrodite';
import mockAxios from 'jest-mock-axios';
import rootReducer from '../app/rootReducer';
import App from '../App';

const NOTIFICATIONS_URL = 'http://localhost:5173/notifications.json';
const COURSES_URL = 'http://localhost:5173/courses.json';

const notificationsData = [
  { id: 'n1', context: { isRead: false, type: 'default', value: 'New course available' } },
  { id: 'n2', context: { isRead: false, type: 'urgent', value: 'New resume available' } },
  { id: 'n3', context: { isRead: true, type: 'urgent', value: 'Already read notification' } },
];

const coursesData = {
  courses: [
    { id: 1, name: 'ES6', credit: 60 },
    { id: 2, name: 'Webpack', credit: 20 },
    { id: 3, name: 'React', credit: 40 },
  ],
};

const createMockStore = (isLoggedIn = false) => configureStore({
  reducer: rootReducer,
  preloadedState: {
    auth: {
      user: {
        email: isLoggedIn ? 'user@holberton.com' : '',
        password: isLoggedIn ? 'longpassword' : '',
      },
      isLoggedIn,
    },
  },
});

const renderApp = (store = createMockStore()) => ({
  store,
  ...render(
    <Provider store={store}>
      <App />
    </Provider>,
  ),
});

const coursesFetchCount = () => mockAxios.get.mock.calls
  .filter(([url]) => url === COURSES_URL).length;

const logInThroughForm = (email = 'user@holberton.com', password = 'longpassword') => {
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: email } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: password } });
  fireEvent.click(screen.getByRole('button', { name: /ok/i }));
};

describe('App component with Redux', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    mockAxios.get.mockImplementation((url) => {
      if (url === NOTIFICATIONS_URL) return Promise.resolve({ data: notificationsData });
      if (url === COURSES_URL) return Promise.resolve({ data: coursesData });
      return Promise.reject(new Error(`Unexpected URL: ${url}`));
    });
  });

  afterEach(() => {
    cleanup();
    mockAxios.reset();
    logSpy.mockRestore();
  });

  test('displays the Login component when isLoggedIn is false', async () => {
    renderApp(createMockStore(false));

    expect(screen.getByRole('heading', { name: /log in to continue/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /course list/i })).not.toBeInTheDocument();
    await screen.findByText('New course available');
  });

  test('displays the CourseList component when isLoggedIn is true', async () => {
    renderApp(createMockStore(true));

    expect(screen.getByRole('heading', { name: /course list/i })).toBeInTheDocument();
    expect(screen.queryByLabelText(/email/i)).not.toBeInTheDocument();
    expect(await screen.findByText('ES6')).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(coursesFetchCount()).toBe(1);
  });

  test('displays the unread notification items fetched on mount', async () => {
    renderApp();

    expect(await screen.findByText('New course available')).toBeInTheDocument();
    expect(mockAxios.get).toHaveBeenCalledWith(NOTIFICATIONS_URL);
    expect(screen.getByText('New resume available')).toBeInTheDocument();
    expect(screen.queryByText('Already read notification')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(coursesFetchCount()).toBe(0);
  });

  test('renders the header, the footer and the News section', async () => {
    renderApp();

    expect(screen.getByRole('heading', { level: 1, name: /school dashboard/i })).toBeInTheDocument();
    expect(screen.getByText(/copyright/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /news from the school/i })).toBeInTheDocument();
    expect(screen.getByText(/holberton school news goes here/i)).toBeInTheDocument();
    await screen.findByText('New course available');
  });

  test('logs in through the form, fetches the courses and logs out', async () => {
    const { store, container } = renderApp();
    await screen.findByText('New course available');

    logInThroughForm();

    expect(store.getState().auth.isLoggedIn).toBe(true);
    expect(await screen.findByText('ES6')).toBeInTheDocument();
    await waitFor(() => expect(coursesFetchCount()).toBe(1));
    expect(container.querySelector('#logoutSection')).toHaveTextContent('Welcome user@holberton.com (logout)');
    expect(screen.getByText(/contact us/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/\(logout\)/i));

    expect(store.getState().auth.isLoggedIn).toBe(false);
    expect(store.getState().courses.courses).toEqual([]);
    expect(screen.getByRole('heading', { name: /log in to continue/i })).toBeInTheDocument();
    expect(screen.queryByText(/contact us/i)).not.toBeInTheDocument();
    expect(screen.getByText('New course available')).toBeInTheDocument();
  });

  test('hides and shows the notifications drawer', async () => {
    renderApp();
    await screen.findByText('New course available');
    const visibleClass = css(StyleSheet.create({
      visible: {
        opacity: 1,
        visibility: 'visible',
      },
    }).visible);
    const drawer = screen.getByText(/here is the list of notifications/i).parentElement;
    expect(drawer).not.toHaveClass(visibleClass);

    fireEvent.click(screen.getByText(/your notifications/i));
    expect(drawer).toHaveClass(visibleClass);

    fireEvent.click(screen.getByLabelText(/close/i));
    expect(drawer).not.toHaveClass(visibleClass);
  });

  test('filters the notifications with the urgent and default buttons', async () => {
    renderApp();
    await screen.findByText('New course available');

    fireEvent.click(screen.getByText('‼️'));
    expect(screen.queryByText('New course available')).not.toBeInTheDocument();
    expect(screen.getByText('New resume available')).toBeInTheDocument();

    fireEvent.click(screen.getByText('??'));
    expect(screen.getByText('New course available')).toBeInTheDocument();
    expect(screen.queryByText('New resume available')).not.toBeInTheDocument();
  });

  test('removes a notification when it is marked as read', async () => {
    renderApp();
    await screen.findByText('New course available');

    fireEvent.click(screen.getByText('New resume available'));

    expect(logSpy).toHaveBeenCalledWith('Notification n2 has been marked as read');
    expect(screen.queryByText('New resume available')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });
});
