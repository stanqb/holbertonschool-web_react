import mockAxios from 'jest-mock-axios';
import notificationsReducer, {
  fetchNotifications,
  markNotificationAsRead,
} from '../notifications/notificationsSlice';

const apiNotifications = [
  {
    id: '5debd76480edafc8af244228',
    author: { id: 'a1', name: { first: 'Poole', last: 'Sanders' } },
    context: {
      guid: 'g1', isRead: true, type: 'urgent', value: 'Already read urgent notification',
    },
  },
  {
    id: '5debd764507712e7a1307303',
    author: { id: 'a2', name: { first: 'Norton', last: 'Grimes' } },
    context: {
      guid: 'g2', isRead: false, type: 'urgent', value: 'Unread urgent notification',
    },
  },
  {
    id: '5debd7644aaed86c97bf9d5e',
    author: { id: 'a3', name: { first: 'Mason', last: 'Douglas' } },
    context: {
      guid: 'g3', isRead: false, type: 'default', value: 'Unread default notification',
    },
  },
];

const unreadNotifications = [
  {
    id: '5debd764507712e7a1307303', type: 'urgent', isRead: false, value: 'Unread urgent notification',
  },
  {
    id: '5debd7644aaed86c97bf9d5e', type: 'default', isRead: false, value: 'Unread default notification',
  },
];

describe('notificationsSlice', () => {
  const initialState = {
    notifications: [],
    loading: false,
  };

  afterEach(() => {
    mockAxios.reset();
    jest.restoreAllMocks();
  });

  test('returns the correct initial state by default', () => {
    expect(notificationsReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  test('fetches the unread notifications with the required fields only', async () => {
    const dispatch = jest.fn();
    const promise = fetchNotifications()(dispatch, () => ({}), undefined);

    expect(mockAxios.get).toHaveBeenCalledWith('http://localhost:5173/notifications.json');
    mockAxios.mockResponse({ data: apiNotifications });
    await promise;

    const fulfilledAction = dispatch.mock.calls[1][0];
    expect(fulfilledAction.type).toBe(fetchNotifications.fulfilled.type);
    expect(fulfilledAction.payload).toEqual(unreadNotifications);
  });

  test('also accepts a response wrapped in a notifications key', async () => {
    const dispatch = jest.fn();
    const promise = fetchNotifications()(dispatch, () => ({}), undefined);

    mockAxios.mockResponse({ data: { notifications: apiNotifications } });
    await promise;

    expect(dispatch.mock.calls[1][0].payload).toEqual(unreadNotifications);
  });

  test('updates the notifications array when fetchNotifications is fulfilled', () => {
    const state = notificationsReducer(initialState, {
      type: fetchNotifications.fulfilled.type,
      payload: unreadNotifications,
    });

    expect(state.notifications).toEqual(unreadNotifications);
  });

  test('removes a notification correctly when markNotificationAsRead is dispatched', () => {
    const logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const state = notificationsReducer(
      { ...initialState, notifications: unreadNotifications },
      markNotificationAsRead('5debd764507712e7a1307303'),
    );

    expect(state.notifications).toEqual(unreadNotifications.slice(1));
    expect(logSpy).toHaveBeenCalledWith('Notification 5debd764507712e7a1307303 has been marked as read');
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
      { type: fetchNotifications.fulfilled.type, payload: unreadNotifications },
    );
    expect(state.loading).toBe(false);
    expect(state.notifications).toHaveLength(2);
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
