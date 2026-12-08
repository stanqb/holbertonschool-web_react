import { render, screen, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../app/rootReducer';
import { login, logout } from '../../features/auth/authSlice';
import { getCurrentYear, getFooterCopy } from '../../utils/utils';
import Footer from './Footer';

const createStore = () => configureStore({ reducer: rootReducer });

const renderWithStore = (store) => render(
  <Provider store={store}>
    <Footer />
  </Provider>,
);

describe('Footer component with Redux', () => {
  test('renders the copyright text with the current year', () => {
    renderWithStore(createStore());
    expect(screen.getByText(`Copyright ${getCurrentYear()} - ${getFooterCopy(true)}`)).toBeInTheDocument();
  });

  test('does not display the Contact us link when isLoggedIn is false', () => {
    renderWithStore(createStore());
    expect(screen.queryByText(/contact us/i)).not.toBeInTheDocument();
  });

  test('displays the Contact us link when isLoggedIn is true', () => {
    const store = createStore();
    store.dispatch(login({ email: 'user@holberton.com', password: 'longpassword' }));
    renderWithStore(store);
    expect(screen.getByText(/contact us/i).tagName).toBe('A');
  });

  test('hides the Contact us link again after logout', () => {
    const store = createStore();
    store.dispatch(login({ email: 'user@holberton.com', password: 'longpassword' }));
    renderWithStore(store);
    expect(screen.getByText(/contact us/i)).toBeInTheDocument();

    act(() => {
      store.dispatch(logout());
    });

    expect(screen.queryByText(/contact us/i)).not.toBeInTheDocument();
  });
});

describe('Footer copyright text', () => {
  test('displays the Copyright {current year} - Holberton School text', () => {
    render(
      <Provider store={configureStore({ reducer: rootReducer })}>
        <Footer />
      </Provider>,
    );
    expect(screen.getByText(`Copyright ${new Date().getFullYear()} - Holberton School`)).toBeInTheDocument();
  });
});
