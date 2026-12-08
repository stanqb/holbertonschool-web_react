import { render, screen } from '@testing-library/react';
import CourseListRow from './CourseListRow';

describe('CourseListRow component', () => {
  test('renders one th with a colspan of 2 when textSecondCell is null', () => {
    render(
      <table>
        <tbody>
          <CourseListRow isHeader textFirstCell="Available courses" />
        </tbody>
      </table>,
    );
    const headers = screen.getAllByRole('columnheader');
    expect(headers).toHaveLength(1);
    expect(headers[0]).toHaveAttribute('colspan', '2');
  });

  test('renders two th cells when textSecondCell is not null', () => {
    render(
      <table>
        <tbody>
          <CourseListRow
            isHeader
            textFirstCell="Course name"
            textSecondCell="Credit"
          />
        </tbody>
      </table>,
    );
    expect(screen.getAllByRole('columnheader')).toHaveLength(2);
  });

  test('renders two td cells within a tr when isHeader is false', () => {
    const { container } = render(
      <table>
        <tbody>
          <CourseListRow textFirstCell="ES6" textSecondCell="60" />
        </tbody>
      </table>,
    );
    const row = container.querySelector('tr');
    expect(row).toBeInTheDocument();
    expect(row.querySelectorAll('td')).toHaveLength(2);
    expect(screen.getAllByRole('cell')).toHaveLength(2);
  });
});

describe('CourseListRow cell contents', () => {
  test('renders a header with one cell spanning two columns', () => {
    render(
      <table>
        <thead>
          <CourseListRow isHeader textFirstCell="Available courses" />
        </thead>
      </table>,
    );
    expect(screen.getByRole('columnheader', { name: 'Available courses' })).toHaveAttribute('colspan', '2');
  });

  test('renders a header with two cells and displays both', () => {
    render(
      <table>
        <thead>
          <CourseListRow isHeader textFirstCell="Course name" textSecondCell="Credit" />
        </thead>
      </table>,
    );
    expect(screen.getByRole('columnheader', { name: 'Course name' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Credit' })).toBeInTheDocument();
  });

  test('renders a regular row and displays both cells', () => {
    render(
      <table>
        <tbody>
          <CourseListRow textFirstCell="ES6" textSecondCell={60} />
        </tbody>
      </table>,
    );
    expect(screen.getByRole('cell', { name: 'ES6' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: '60' })).toBeInTheDocument();
  });
});
