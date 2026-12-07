import { useSelector } from 'react-redux';
import WithLogging from '../../components/HOC/WithLogging';
import CourseListRow from './CourseListRow/CourseListRow';

function CourseList() {
  const courses = useSelector((state) => state.courses.courses) ?? [];

  return (
    <div className="relative overflow-x-auto w-4/5 mx-auto my-32">
      {courses.length === 0 ? (
        <table id="CourseList" className="w-full">
          <thead>
            <CourseListRow isHeader textFirstCell="No course available yet" />
          </thead>
        </table>
      ) : (
        <table id="CourseList" className="w-full">
          <thead>
            <CourseListRow textFirstCell="Available courses" isHeader />
            <CourseListRow
              textFirstCell="Course name"
              textSecondCell="Credit"
              isHeader
            />
          </thead>
          <tbody>
            {courses.map(({ id, name, credit }) => (
              <CourseListRow
                key={id}
                textFirstCell={name}
                textSecondCell={credit}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default WithLogging(CourseList);
