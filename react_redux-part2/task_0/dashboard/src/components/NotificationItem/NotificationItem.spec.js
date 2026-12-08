import { render, fireEvent, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../app/rootReducer';
import { fetchNotifications } from '../../features/notifications/notificationsSlice';
import NotificationItem from './NotificationItem';
import Notifications from '../Notifications/Notifications.jsx';
import { getLatestNotification } from '../../utils/utils';

const notificationsList = [
  { id: 1, type: 'default', value: 'New course available' },
  { id: 2, type: 'urgent', value: 'New resume available' },
  {
    id: 3,
    type: 'urgent',
    value: 'Urgent requirement - complete by EOD',
    html: { __html: getLatestNotification() },
  },
];

const renderNotifications = () => {
  const store = configureStore({ reducer: rootReducer });
  store.dispatch({ type: fetchNotifications.fulfilled.type, payload: notificationsList });
  return render(
    <Provider store={store}>
      <Notifications />
    </Provider>,
  );
};

test('renders the notifications title', () => {
  renderNotifications();
  expect(
    screen.getByText(/Here is the list of notifications/i),
  ).toBeInTheDocument();
});

test('renders the close button', () => {
  renderNotifications();
  expect(screen.getByLabelText(/close/i)).toBeInTheDocument();
});

test('renders 3 notification items with the appropriate text and types', () => {
  renderNotifications();
  const items = screen.getAllByRole('listitem');

  expect(items).toHaveLength(3);

  expect(items[0]).toHaveTextContent('New course available');
  expect(items[0]).toHaveAttribute('data-notification-type', 'default');

  expect(items[1]).toHaveTextContent('New resume available');
  expect(items[1]).toHaveAttribute('data-notification-type', 'urgent');

  expect(items[2]).toHaveTextContent('Urgent requirement - complete by EOD');
  expect(items[2]).toHaveAttribute('data-notification-type', 'urgent');

  const strongElement = items[2].querySelector('strong');
  expect(strongElement).toBeInTheDocument();
  expect(strongElement).toHaveTextContent('Urgent requirement');
});

describe('NotificationItem markAsRead', () => {
  test('calls markAsRead with its id when the item is clicked', () => {
    const markAsReadMock = jest.fn();
    const { container } = render(
      <NotificationItem id={1} type="default" value="test" markAsRead={markAsReadMock} />,
    );
    container.querySelector('li').click();
    expect(markAsReadMock).toHaveBeenCalledTimes(1);
    expect(markAsReadMock).toHaveBeenCalledWith(1);
  });
});

describe('NotificationItem memo', () => {
  test('is exported as a memoized functional component', () => {
    expect(NotificationItem.$$typeof).toBe(Symbol.for('react.memo'));
    expect(typeof NotificationItem.type).toBe('function');
  });

  test('calls markAsRead with its id when an html item is clicked', () => {
    const markAsReadMock = jest.fn();
    const { container } = render(
      <NotificationItem
        id={3}
        type="urgent"
        html={{ __html: '<strong>Urgent requirement</strong> - complete by EOD' }}
        markAsRead={markAsReadMock}
      />,
    );
    fireEvent.click(container.querySelector('strong'));
    expect(markAsReadMock).toHaveBeenCalledWith(3);
  });
});

describe('NotificationItem colors', () => {
  test('displays a default notification text in blue', () => {
    render(
      <ul>
        <NotificationItem id={1} type="default" value="New course available" />
      </ul>,
    );
    const item = screen.getByText('New course available');
    expect(item).toHaveAttribute('data-notification-type', 'default');
    expect(item).toHaveStyle({ color: 'blue' });
  });

  test('displays an urgent notification text in red', () => {
    render(
      <ul>
        <NotificationItem id={2} type="urgent" value="New resume available" />
      </ul>,
    );
    const item = screen.getByText('New resume available');
    expect(item).toHaveAttribute('data-notification-type', 'urgent');
    expect(item).toHaveStyle({ color: 'red' });
  });
});
