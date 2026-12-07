import mockAxios from 'jest-mock-axios';
import notificationsReducer, {
  fetchNotifications,
  markNotificationAsRead,
  showDrawer,
  hideDrawer,
} from '../notifications/notificationsSlice';
import { getLatestNotification } from '../../utils/utils';

describe('notificationsSlice', () => {
  const initialState = {
    notifications: [],
    displayDrawer: true,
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

  test('sets displayDrawer to true when showDrawer is dispatched', () => {
    const state = notificationsReducer({ ...initialState, displayDrawer: false }, showDrawer());
    expect(state.displayDrawer).toBe(true);
  });

  test('sets displayDrawer to false when hideDrawer is dispatched', () => {
    const state = notificationsReducer(initialState, hideDrawer());
    expect(state.displayDrawer).toBe(false);
  });
});
