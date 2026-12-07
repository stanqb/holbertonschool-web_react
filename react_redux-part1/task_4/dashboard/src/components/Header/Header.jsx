import { useDispatch, useSelector } from 'react-redux';
import holbertonLogo from '../../assets/holberton-logo.jpg';
import { logout } from '../../features/auth/authSlice';

function Header() {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  const handleLogout = (event) => {
    event.preventDefault();
    dispatch(logout());
  };

  return (
    <>
      <div className="App-header flex items-center px-3 pt-2 mb-10 max-[520px]:flex-col max-[520px]:gap-2 max-[520px]:text-center">
        <img src={holbertonLogo} alt="holberton logo" className="w-60 h-60" />
        <h1 className="text-5xl font-bold text-[color:var(--main-color)] max-[520px]:text-4xl">School Dashboard</h1>
      </div>
      {isLoggedIn && (
        <section id="logoutSection" className="px-3 -mt-6 mb-6">
          Welcome <strong>{user?.email}</strong>{' '}
          <a href="#" className="italic cursor-pointer" onClick={handleLogout}>(logout)</a>
        </section>
      )}
    </>
  );
}

export default Header;
