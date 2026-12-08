import { Profiler } from 'react';
import {
  render, screen, fireEvent, act,
} from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { StyleSheet, css } from 'aphrodite';
import mockAxios from 'jest-mock-axios';
import rootReducer from '../../app/rootReducer';
import notificationsReducer, { fetchNotifications } from '../../features/notifications/notificationsSlice';
import Notifications from './Notifications';

const apiNotifications = [
  { id: 'n1', context: { isRead: false, type: 'urgent', value: 'Urgent notification one' } },
  { id: 'n2', context: { isRead: false, type: 'default', value: 'Default notification one' } },
  { id: 'n3', context: { isRead: true, type: 'urgent', value: 'Already read notification' } },
  { id: 'n4', context: { isRead: false, type: 'default', value: 'Default notification two' } },
];

const notificationsList = [
  {
    id: 'n1', type: 'urgent', isRead: false, value: 'Urgent notification one',
  },
  {
    id: 'n2', type: 'default', isRead: false, value: 'Default notification one',
  },
  {
    id: 'n4', type: 'default', isRead: false, value: 'Default notification two',
  },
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
const displayedValues = () => screen.getAllByRole('listitem').map((item) => item.textContent);

let logSpy;

beforeEach(() => {
  logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  mockAxios.reset();
  logSpy.mockRestore();
});

describe('Notifications component with Redux', () => {
  test('always renders the Your notifications text', () => {
    renderWithStore(createStore());
    expect(screen.getByText(/your notifications/i)).toBeInTheDocument();
  });

  test('renders the empty message when there are no notifications', () => {
    renderWithStore(createStore());
    expect(screen.getByText(/no new notifications for now/i)).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  test('displays the unread notification items fetched with fetchNotifications', async () => {
    const store = createStore();
    const request = store.dispatch(fetchNotifications());
    mockAxios.mockResponse({ data: apiNotifications });
    await request;
    renderWithStore(store);

    expect(mockAxios.get).toHaveBeenCalledWith('http://localhost:5173/notifications.json');
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.queryByText('Already read notification')).not.toBeInTheDocument();
  });

  test('works with a store containing only the notifications reducer', () => {
    const store = configureStore({ reducer: { notifications: notificationsReducer } });
    fillStore(store);
    renderWithStore(store);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  test('removes a notification from the list when it is marked as read', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);

    fireEvent.click(screen.getByText('Default notification one'));

    expect(logSpy).toHaveBeenCalledWith('Notification n2 has been marked as read');
    expect(store.getState().notifications.notifications.map(({ id }) => id)).toEqual(['n1', 'n4']);
    expect(screen.queryByText('Default notification one')).not.toBeInTheDocument();
  });
});

describe('Notifications filters', () => {
  test('displays the urgent and default filter buttons', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);
    expect(screen.getByRole('button', { name: '‼️' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '??' })).toBeInTheDocument();
  });

  test('displays all the notifications by default', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);
    expect(displayedValues()).toEqual([
      'Urgent notification one', 'Default notification one', 'Default notification two',
    ]);
  });

  test('displays only the urgent notifications after clicking ‼️', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);

    fireEvent.click(screen.getByText('‼️'));

    expect(displayedValues()).toEqual(['Urgent notification one']);
    screen.getAllByRole('listitem').forEach((item) => {
      expect(item).toHaveAttribute('data-notification-type', 'urgent');
    });
  });

  test('displays only the default notifications after clicking ??', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);

    fireEvent.click(screen.getByText('??'));

    expect(displayedValues()).toEqual(['Default notification one', 'Default notification two']);
    screen.getAllByRole('listitem').forEach((item) => {
      expect(item).toHaveAttribute('data-notification-type', 'default');
    });
  });

  test('toggles between urgent and default, and back to all', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);

    fireEvent.click(screen.getByText('‼️'));
    expect(screen.getAllByRole('listitem')).toHaveLength(1);

    fireEvent.click(screen.getByText('??'));
    expect(screen.getAllByRole('listitem')).toHaveLength(2);

    fireEvent.click(screen.getByText('??'));
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  test('does not change the notifications stored in Redux', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);

    fireEvent.click(screen.getByText('‼️'));

    expect(store.getState().notifications.notifications).toEqual(notificationsList);
  });
});

describe('Notifications drawer', () => {
  test('hides the drawer by default (no Aphrodite visible style)', () => {
    const store = createStore();
    fillStore(store);
    renderWithStore(store);
    expect(getDrawer()).not.toHaveClass(visibleClass);
  });

  test('toggles the Aphrodite visible style with the title and the close button', () => {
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

    fireEvent.click(screen.getByText(/your notifications/i));
    fireEvent.click(screen.getByLabelText(/close/i));

    expect(onRender).toHaveBeenCalledTimes(rendersBefore);
  });
});

describe('Notifications loading state', () => {
  test('displays Loading... while the notifications are fetched, then the list', async () => {
    const store = createStore();
    renderWithStore(store);

    let request;
    act(() => {
      request = store.dispatch(fetchNotifications());
    });

    expect(store.getState().notifications.loading).toBe(true);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);

    await act(async () => {
      mockAxios.mockResponse({ data: apiNotifications });
      await request;
    });

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  test('hides the loading indicator when fetching the notifications fails', async () => {
    const store = createStore();
    renderWithStore(store);

    let request;
    act(() => {
      request = store.dispatch(fetchNotifications());
    });

    await act(async () => {
      mockAxios.mockError(new Error('Network error'));
      await request;
    });

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    expect(screen.getByText(/no new notifications for now/i)).toBeInTheDocument();
  });
});
