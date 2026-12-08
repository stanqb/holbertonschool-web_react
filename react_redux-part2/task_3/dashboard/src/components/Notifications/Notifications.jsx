import { memo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StyleSheet, css } from 'aphrodite';
import closeButton from '../../assets/close-icon.png';
import NotificationItem from '../NotificationItem/NotificationItem';
import { markNotificationAsRead as markNotificationAsReadAction } from '../../features/notifications/notificationsSlice';
import { getFilteredNotifications, selectNotifications } from '../../features/selectors/notificationsSelector';

const styles = StyleSheet.create({
  notificationItems: {
    opacity: 0,
    visibility: 'hidden',
  },
  visible: {
    opacity: 1,
    visibility: 'visible',
  },
});

const selectLoading = (state) => (Array.isArray(state.notifications) ? false : Boolean(state.notifications?.loading));

const Notifications = memo(function Notifications() {
  const [currentFilter, setCurrentFilter] = useState('all');
  const notifications = useSelector(selectNotifications);
  const filteredNotifications = useSelector((state) => getFilteredNotifications(state, currentFilter));
  const loading = useSelector(selectLoading);
  const dispatch = useDispatch();
  const DrawerRef = useRef(null);

  const handleToggleDrawer = () => {
    const drawer = DrawerRef.current;
    if (!drawer) return;

    const visibleClass = css(styles.visible);
    if (drawer.classList.contains(visibleClass)) {
      drawer.classList.remove(visibleClass, 'visible');
    } else {
      drawer.classList.add(visibleClass, 'visible');
    }
  };

  const handleSetFilterUrgent = () => {
    setCurrentFilter((filter) => (filter === 'urgent' ? 'all' : 'urgent'));
  };

  const handleSetFilterDefault = () => {
    setCurrentFilter((filter) => (filter === 'default' ? 'all' : 'default'));
  };

  const markNotificationAsRead = (id) => {
    dispatch(markNotificationAsReadAction(id));
  };

  return (
    <>
      <div
        className="notification-title text-right mr-3 mt-1 cursor-pointer max-[912px]:mr-6"
        onClick={handleToggleDrawer}
      >
        Your notifications
      </div>
      <div
        ref={DrawerRef}
        className={`Notifications notification-items ${css(styles.notificationItems)} relative w-1/4 ml-auto mr-3 mt-1 p-1.5 border-[3px] border-dotted border-[color:var(--main-color)] max-[912px]:fixed max-[912px]:inset-0 max-[912px]:z-50 max-[912px]:w-full max-[912px]:h-screen max-[912px]:m-0 max-[912px]:p-3 max-[912px]:bg-white max-[912px]:text-xl`}
      >
        {loading && (
          <p className="ml-0.5 my-0.5 max-[912px]:m-0">Loading...</p>
        )}
        {!loading && notifications.length > 0 && (
          <>
            <p className="ml-0.5 mt-0.5 max-[912px]:m-0">Here is the list of notifications</p>
            <button
              aria-label="Close"
              className="absolute top-1.5 right-1.5 cursor-pointer max-[912px]:top-3 max-[912px]:right-3"
              onClick={handleToggleDrawer}
            >
              <img src={closeButton} alt="close icon" className="w-3 h-3" />
            </button>
            <div className="flex gap-1 my-1.5">
              <button
                type="button"
                className={`border px-1 cursor-pointer${currentFilter === 'urgent' ? ' bg-gray-200' : ''}`}
                onClick={handleSetFilterUrgent}
              >
                ‼️
              </button>
              <button
                type="button"
                className={`border px-1 cursor-pointer${currentFilter === 'default' ? ' bg-gray-200' : ''}`}
                onClick={handleSetFilterDefault}
              >
                ??
              </button>
            </div>
            <ul className="list-[square] pl-5 ml-0.5 mb-0.5 max-[912px]:list-none max-[912px]:p-0 max-[912px]:m-0 max-[912px]:mt-0.5">
              {filteredNotifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  id={notification.id}
                  type={notification.type}
                  value={notification.value}
                  markAsRead={markNotificationAsRead}
                />
              ))}
            </ul>
          </>
        )}
        {!loading && notifications.length === 0 && (
          <p className="ml-0.5 my-0.5 max-[912px]:m-0">No new notifications for now</p>
        )}
      </div>
    </>
  );
});

export default Notifications;
