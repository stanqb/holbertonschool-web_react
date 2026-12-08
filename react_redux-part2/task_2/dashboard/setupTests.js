import '@testing-library/jest-dom';
import { StyleSheetTestUtils } from 'aphrodite';

// Aphrodite never injects real styles in tests: no injection after teardown,
// and elements hidden by Aphrodite styles stay queryable.
StyleSheetTestUtils.suppressStyleInjection();

afterEach(() => {
  StyleSheetTestUtils.clearBufferAndResumeStyleInjection();
  StyleSheetTestUtils.suppressStyleInjection();
});
