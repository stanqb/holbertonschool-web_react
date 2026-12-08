import mockAxios from 'jest-mock-axios';

jest.mock('axios', () => require('jest-mock-axios'));
import notificationsReducer, {
  fetchNotifications,
  markNotificationAsRead,
} from '../notifications/notificationsSlice';
import { getLatestNotification } from '../../utils/utils';

describe('notificationsSlice', () => {
  const initialState = {
    notifications: [],
    loading: false,
  };

  const notifications = [
    { id: 1, type: 'default', value: 'New course available' },
    { id: 2, type: 'urgent', value: 'New resume available' },
    { id: 3, type: 'urgent', html: { __html: '' } },
  ];

  afterEach(() => {
    mockAxios.reset();
    jest.restoreAllMocks();
  });

  test('returns the correct initial state by default', () => {
    expect(notificationsReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  test('fetches notifications data correctly', async () => {
    const dispatch = jest.fn();
    const promise = fetchNotifications()(dispatch, () => ({}), undefined);

    expect(mockAxios.get).toHaveBeenCalledWith('http://localhost:5173/notifications.json');
    mockAxios.mockResponse({ data: { notifications } });
    await promise;

    const fulfilledAction = dispatch.mock.calls[1][0];
    expect(fulfilledAction.type).toBe(fetchNotifications.fulfilled.type);
    expect(fulfilledAction.payload).toHaveLength(3);
    expect(fulfilledAction.payload[0]).toEqual(notifications[0]);
    expect(fulfilledAction.payload[1]).toEqual(notifications[1]);
    expect(fulfilledAction.payload[2].id).toBe(3);
    expect(fulfilledAction.payload[2].html.__html).toBe(getLatestNotification());
  });

  test('adds the latest notification with id 3 when it is missing', async () => {
    const dispatch = jest.fn();
    const promise = fetchNotifications()(dispatch, () => ({}), undefined);

    mockAxios.mockResponse({ data: { notifications: notifications.slice(0, 2) } });
    await promise;

    const fulfilledAction = dispatch.mock.calls[1][0];
    expect(fulfilledAction.payload).toHaveLength(3);
    expect(fulfilledAction.payload.find((notification) => notification.id === 3).html.__html)
      .toBe(getLatestNotification());
  });

  test('updates the notifications array when fetchNotifications is fulfilled', () => {
    const state = notificationsReducer(initialState, {
      type: fetchNotifications.fulfilled.type,
      payload: notifications,
    });

    expect(state.notifications).toEqual(notifications);
  });

  test('removes a notification correctly when markNotificationAsRead is dispatched', () => {
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const state = notificationsReducer(
      { ...initialState, notifications },
      markNotificationAsRead(1),
    );

    expect(state.notifications).toEqual(notifications.slice(1));
    expect(logSpy).toHaveBeenCalledWith('Notification 1 has been marked as read');
  });
});

describe('notificationsSlice loading', () => {
  test('sets loading to true when fetchNotifications is pending', () => {
    const state = notificationsReducer(undefined, { type: fetchNotifications.pending.type });
    expect(state.loading).toBe(true);
  });

  test('sets loading to false when fetchNotifications is fulfilled', () => {
    const state = notificationsReducer(
      { notifications: [], loading: true },
      { type: fetchNotifications.fulfilled.type, payload: [{ id: 1, type: 'default', value: 'New' }] },
    );
    expect(state.loading).toBe(false);
    expect(state.notifications).toHaveLength(1);
  });

  test('sets loading to false when fetchNotifications is rejected', () => {
    const state = notificationsReducer(
      { notifications: [], loading: true },
      { type: fetchNotifications.rejected.type, error: { message: 'Network error' } },
    );
    expect(state.loading).toBe(false);
    expect(state.notifications).toEqual([]);
  });
});
