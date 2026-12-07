import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../app/rootReducer';
import { login } from '../../features/auth/authSlice';
import Header from './Header';

const createStore = () => configureStore({ reducer: rootReducer });

const renderWithStore = (store) => render(
  <Provider store={store}>
    <Header />
  </Provider>,
);

describe('Header component with Redux', () => {
  test('renders the Holberton logo and the title', () => {
    renderWithStore(createStore());
    expect(screen.getByAltText(/holberton logo/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /school dashboard/i })).toBeInTheDocument();
  });

  test('does not render the logoutSection when the user is logged out', () => {
    const { container } = renderWithStore(createStore());
    expect(container.querySelector('#logoutSection')).not.toBeInTheDocument();
  });

  test('renders the logout link when isLoggedIn is true', () => {
    const store = createStore();
    store.dispatch(login({ email: 'user@holberton.com', password: 'longpassword' }));
    renderWithStore(store);
    expect(screen.getByText(/\(logout\)/i)).toBeInTheDocument();
  });

  test('renders the welcome message with the email used to log in', () => {
    const store = createStore();
    store.dispatch(login({ email: 'user@holberton.com', password: 'longpassword' }));
    const { container } = renderWithStore(store);
    expect(container.querySelector('#logoutSection')).toHaveTextContent('Welcome user@holberton.com (logout)');
  });

  test('dispatches logout when clicking on the logout link', () => {
    const store = createStore();
    store.dispatch(login({ email: 'user@holberton.com', password: 'longpassword' }));
    const { container } = renderWithStore(store);

    fireEvent.click(screen.getByText(/\(logout\)/i));

    expect(store.getState().auth.isLoggedIn).toBe(false);
    expect(store.getState().auth.user).toEqual({ email: '', password: '' });
    expect(container.querySelector('#logoutSection')).not.toBeInTheDocument();
  });
});

describe('Header welcome message', () => {
  test('displays the entered email in the welcome message', () => {
    const store = configureStore({ reducer: rootReducer });
    store.dispatch(login({ email: 'student@holberton.com', password: 'longpassword' }));
    render(
      <Provider store={store}>
        <Header />
      </Provider>,
    );
    expect(screen.getByText(/welcome/i)).toBeInTheDocument();
    expect(screen.getByText('student@holberton.com')).toBeInTheDocument();
  });
});

describe('Header with a mock store containing only isLoggedIn', () => {
  test('renders the logout link when isLoggedIn is set to true', () => {
    const store = configureStore({
      reducer: rootReducer,
      preloadedState: { auth: { isLoggedIn: true } },
    });
    render(
      <Provider store={store}>
        <Header />
      </Provider>,
    );
    expect(screen.getByText(/\(logout\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByText(/\(logout\)/i));
    expect(store.getState().auth.isLoggedIn).toBe(false);
  });
});
