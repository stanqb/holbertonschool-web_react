import { render, fireEvent, screen } from '@testing-library/react';
import NotificationItem from './NotificationItem';

const renderItem = (props) => render(
  <ul>
    <NotificationItem {...props} />
  </ul>,
);

describe('NotificationItem', () => {
  test('displays a default notification text in blue', () => {
    renderItem({ id: 'n1', type: 'default', value: 'New course available' });
    const item = screen.getByText('New course available');
    expect(item).toHaveAttribute('data-notification-type', 'default');
    expect(item).toHaveStyle({ color: 'blue' });
  });

  test('displays an urgent notification text in red', () => {
    renderItem({ id: 'n2', type: 'urgent', value: 'New resume available' });
    const item = screen.getByText('New resume available');
    expect(item).toHaveAttribute('data-notification-type', 'urgent');
    expect(item).toHaveStyle({ color: 'red' });
  });

  test('calls markAsRead with its id when the item is clicked', () => {
    const markAsRead = jest.fn();
    renderItem({
      id: '5debd764507712e7a1307303', type: 'urgent', value: 'Click me', markAsRead,
    });
    fireEvent.click(screen.getByText('Click me'));
    expect(markAsRead).toHaveBeenCalledTimes(1);
    expect(markAsRead).toHaveBeenCalledWith('5debd764507712e7a1307303');
  });

  test('ignores the html prop and renders the value as text', () => {
    renderItem({
      id: 'n3', type: 'urgent', value: 'Plain value', html: { __html: '<strong>Bold</strong>' },
    });
    expect(screen.getByText('Plain value')).toBeInTheDocument();
    expect(screen.queryByText('Bold')).not.toBeInTheDocument();
  });

  test('is exported as a memoized functional component', () => {
    expect(NotificationItem.$$typeof).toBe(Symbol.for('react.memo'));
    expect(typeof NotificationItem.type).toBe('function');
  });
});
