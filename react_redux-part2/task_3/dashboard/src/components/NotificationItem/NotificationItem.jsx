import { memo } from 'react';
import PropTypes from 'prop-types';

const mobileClass = 'max-[912px]:border-b max-[912px]:border-black max-[912px]:py-[11px] max-[912px]:pl-2 max-[912px]:text-xl';

const NotificationItem = memo(function NotificationItem({
  type = 'default',
  value = '',
  id = null,
  markAsRead,
}) {
  const handleClick = () => {
    if (markAsRead) {
      markAsRead(id);
    }
  };

  return (
    <li
      className={mobileClass}
      style={{ color: type === 'urgent' ? 'red' : 'blue' }}
      data-notification-type={type}
      onClick={handleClick}
    >
      {value}
    </li>
  );
});

NotificationItem.propTypes = {
  id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  type: PropTypes.string,
  value: PropTypes.string,
  markAsRead: PropTypes.func,
};

export default NotificationItem;
