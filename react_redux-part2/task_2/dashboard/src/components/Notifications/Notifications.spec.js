import { Profiler } from 'react';
import {
  render, screen, fireEvent, act,
} from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { StyleSheet, css } from 'aphrodite';
import mockAxios from 'jest-mock-axios';

jest.mock('axios', () => require('jest-mock-axios'));
import rootReducer from '../../app/rootReducer';
import notificationsReducer, { fetchNotifications } from '../../features/notifications/notificationsSlice';
import { getLatestNotification } from '../../utils/utils';
import Notifications from './Notifications';

const apiNotifications = [
  { id: 1, type: 'default', value: 'New course available' },
  { id: 2, type: 'urgent', value: 'New resume available' },
  { id: 3, type: 'urgent', html: { __html: '' } },
];

const notificationsList = [
  { id: 1, type: 'default', value: 'New course available' },
  { id: 2, type: 'urgent', value: 'New resume available' },
  { id: 3, type: 'urgent', html: { __html: getLatestNotification() } },
];

// Same definition as the "visible" Aphrodite style object of the component
const visibleClass = css(StyleSheet.create({
  visible: {
    opacity: 1,
    visibility: 'visible',
  },
}).visible);

const createStore = () => configureStore({ reducer: rootReducer });

const fillStore = (store, notifications = notificationsList) => {
  store.dispatch({ type: fetchNotifications.fulfilled.type, payload: notifications });
};

const renderWithStore = (store, onRender = () => {}) => render(
  <Provider store={store}>
    <Profiler id="Notifications" onRender={onRender}>
      <Notifications />
    </Profiler>
  </Provider>,
);

const getDrawer = () => screen.getByText(/here is the list of notifications/i).parentElement;

describe('Notifications component with Redux', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    mockAxios.reset();
    logSpy.mockRestore();
  });

  test('always renders the Your notifications text', () => {
    renderWithStore(createStore());
    expect(screen.getByText(/your notifications/i)).toBeInTheDocument();
  });

  test('renders the empty message when there are no notifications', () => {
    renderWithStore(createStore());
    expect(screen.getByText(/no new notifications for now/i)).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  test('displays the notification items fetched with fetchNotifications', async () => {
    const store = createStore();
    const request = store.dispatch(fetchNotifications());
    mockAxios.mockResponse({ data: { notifications: apiNotifications } });
    await request;
    renderWithStore(store);

    expect(mockAxios.get).toHaveBeenCalledWith('http://localhost:5173/notifications.json');
    expect(screen.getByText(/here is the list of notifications/i)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText('Urgent requirement').tagName).toBe('STRONG');
  });

  test('works with a store containing only the notifications reducer', () => {
    const store = configureStore({ reducer: { notifications: notificationsReducer } });
    fillStore(store);
    renderWithStore(store);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  test('hides the drawer by default (no Aphrodite visible style)', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);
    expect(getDrawer()).not.toHaveClass(visibleClass);
  });

  test('toggles the Aphrodite visible style when clicking on Your notifications', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);
    const drawer = getDrawer();

    fireEvent.click(screen.getByText(/your notifications/i));
    expect(drawer).toHaveClass(visibleClass);

    fireEvent.click(screen.getByText(/your notifications/i));
    expect(drawer).not.toHaveClass(visibleClass);
  });

  test('removes the Aphrodite visible style when clicking on the close button', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);
    const drawer = getDrawer();

    fireEvent.click(screen.getByText(/your notifications/i));
    expect(drawer).toHaveClass(visibleClass);

    fireEvent.click(screen.getByLabelText(/close/i));
    expect(drawer).not.toHaveClass(visibleClass);
  });

  test('does not re-render the component when the drawer is toggled', () => {
    const store = createStore();
    fillStore(store);
    const onRender = jest.fn();
    renderWithStore(store, onRender);
    const rendersBefore = onRender.mock.calls.length;
    const stateBefore = store.getState();

    fireEvent.click(screen.getByText(/your notifications/i));
    fireEvent.click(screen.getByLabelText(/close/i));
    fireEvent.click(screen.getByText(/your notifications/i));

    expect(onRender).toHaveBeenCalledTimes(rendersBefore);
    expect(store.getState()).toBe(stateBefore);
  });

  test('keeps the drawer state in the DOM only (no displayDrawer in the store)', () => {
    const store = createStore();
    expect(store.getState().notifications).toEqual({ notifications: [], loading: false });
  });

  test('removes a notification from the list when it is marked as read', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);

    fireEvent.click(screen.getByText('New resume available'));

    expect(logSpy).toHaveBeenCalledWith('Notification 2 has been marked as read');
    expect(store.getState().notifications.notifications.map(({ id }) => id)).toEqual([1, 3]);
    expect(screen.queryByText('New resume available')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
  });

  test('keeps the drawer visible after a notification is marked as read', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);
    const drawer = getDrawer();

    fireEvent.click(screen.getByText(/your notifications/i));
    fireEvent.click(screen.getByText('New course available'));

    expect(drawer).toHaveClass(visibleClass);
  });
});

describe('Notifications loading state', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    mockAxios.reset();
    logSpy.mockRestore();
  });

  test('displays Loading... while the notifications are fetched, then the list', async () => {
    const store = createStore();
    renderWithStore(store);

    let request;
    act(() => {
      request = store.dispatch(fetchNotifications());
    });

    expect(store.getState().notifications.loading).toBe(true);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.queryByText(/here is the list of notifications/i)).not.toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);

    await act(async () => {
      mockAxios.mockResponse({ data: { notifications: apiNotifications } });
      await request;
    });

    expect(store.getState().notifications.loading).toBe(false);
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    expect(screen.getByText(/here is the list of notifications/i)).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  test('hides the loading indicator when fetching the notifications fails', async () => {
    const store = createStore();
    renderWithStore(store);

    let request;
    act(() => {
      request = store.dispatch(fetchNotifications());
    });
    expect(screen.getByText('Loading...')).toBeInTheDocument();

    await act(async () => {
      mockAxios.mockError(new Error('Network error'));
      await request;
    });

    expect(store.getState().notifications.loading).toBe(false);
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    expect(screen.getByText(/no new notifications for now/i)).toBeInTheDocument();
  });

  test('does not display Loading... when loading is false', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });
});
