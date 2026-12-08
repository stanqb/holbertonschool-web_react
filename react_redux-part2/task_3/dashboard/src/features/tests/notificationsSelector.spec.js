import { getFilteredNotifications } from '../selectors/notificationsSelector';
import { getFilteredNotifications as getFilteredNotificationsAlias } from '../selectors/notificationSelector';

const notifications = [
  {
    id: 'n1', type: 'urgent', isRead: false, value: 'Urgent one',
  },
  {
    id: 'n2', type: 'default', isRead: false, value: 'Default one',
  },
  {
    id: 'n3', type: 'urgent', isRead: false, value: 'Urgent two',
  },
];

const state = { notifications: { notifications, loading: false } };

describe('getFilteredNotifications', () => {
  test('returns all notifications with the all filter', () => {
    expect(getFilteredNotifications(state, 'all')).toEqual(notifications);
  });

  test('returns only the urgent notifications with the urgent filter', () => {
    expect(getFilteredNotifications(state, 'urgent').map(({ id }) => id)).toEqual(['n1', 'n3']);
  });

  test('returns only the default notifications with the default filter', () => {
    expect(getFilteredNotifications(state, 'default').map(({ id }) => id)).toEqual(['n2']);
  });

  test('is memoized: same inputs return the same array reference', () => {
    const first = getFilteredNotifications(state, 'urgent');
    const second = getFilteredNotifications(state, 'urgent');
    expect(second).toBe(first);
  });

  test('is exported from both selector file names', () => {
    expect(getFilteredNotificationsAlias).toBe(getFilteredNotifications);
  });
});
