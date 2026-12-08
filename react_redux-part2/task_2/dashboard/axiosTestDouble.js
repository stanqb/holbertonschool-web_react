// Jest maps "axios" to this file (see package.json).
// It is the jest-mock-axios object, so tests can drive requests with
// mockAxios.mockResponse(). When a test installs axios-mock-adapter on it
// (new MockAdapter(axios)), requests go through the real axios with that adapter.
import mockAxios from 'jest-mock-axios';
import realAxios from 'axios/dist/browser/axios.cjs';

['get', 'delete', 'head', 'options', 'post', 'put', 'patch', 'request'].forEach((method) => {
  const mockMethod = mockAxios[method];
  const mockImplementation = mockMethod.getMockImplementation();

  mockMethod.mockImplementation((...args) => {
    const adapter = mockAxios.defaults?.adapter;
    if (typeof adapter === 'function') {
      return realAxios.create({ adapter })[method](...args);
    }
    return mockImplementation(...args);
  });
});

export default mockAxios;
