import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import mockAxios from 'jest-mock-axios';
import rootReducer from '../../app/rootReducer';
import { fetchNotifications, hideDrawer } from '../../features/notifications/notificationsSlice';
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

const createStore = () => configureStore({ reducer: rootReducer });

const fillStore = (store, notifications = notificationsList) => {
  store.dispatch({ type: fetchNotifications.fulfilled.type, payload: notifications });
};

const renderWithStore = (store) => render(
  <Provider store={store}>
    <Notifications />
  </Provider>,
);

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

  test('sets displayDrawer to false when closing the drawer', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);

    fireEvent.click(screen.getByLabelText(/close/i));

    expect(store.getState().notifications.displayDrawer).toBe(false);
    expect(screen.queryByText(/here is the list of notifications/i)).not.toBeInTheDocument();
  });

  test('sets displayDrawer to true when opening the drawer', () => {
    const store = createStore();
    fillStore(store);
    store.dispatch(hideDrawer());
    renderWithStore(store);

    fireEvent.click(screen.getByText(/your notifications/i));

    expect(store.getState().notifications.displayDrawer).toBe(true);
    expect(screen.getByText(/here is the list of notifications/i)).toBeInTheDocument();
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

  test('bounces when there are notifications and the drawer is hidden', () => {
    const store = createStore();
    fillStore(store);
    store.dispatch(hideDrawer());
    renderWithStore(store);
    expect(screen.getByText(/your notifications/i)).toHaveClass('animate-bounce');
  });

  test('does not bounce when the drawer is displayed', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);
    expect(screen.getByText(/your notifications/i)).not.toHaveClass('animate-bounce');
  });
});
