import mockAxios from 'jest-mock-axios';

jest.mock('axios', () => require('jest-mock-axios'));
import authReducer, { login, logout } from '../auth/authSlice';

describe('authSlice', () => {
  const initialState = {
    user: {
      email: '',
      password: '',
    },
    isLoggedIn: false,
  };

  afterEach(() => {
    mockAxios.reset();
  });

  test('returns the correct initial state by default', () => {
    expect(authReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  test('updates the state correctly when the login action is dispatched', () => {
    const state = authReducer(
      initialState,
      login({ email: 'user@holberton.com', password: 'password123' }),
    );

    expect(state.user.email).toBe('user@holberton.com');
    expect(state.user.password).toBe('password123');
    expect(state.isLoggedIn).toBe(true);
  });

  test('resets the state correctly when the logout action is dispatched', () => {
    const loggedInState = {
      user: {
        email: 'user@holberton.com',
        password: 'password123',
      },
      isLoggedIn: true,
    };

    const state = authReducer(loggedInState, logout());

    expect(state.user.email).toBe('');
    expect(state.user.password).toBe('');
    expect(state.isLoggedIn).toBe(false);
  });
});
