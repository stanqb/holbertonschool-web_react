import { useDispatch, useSelector } from 'react-redux';
import WithLogging from '../../components/HOC/WithLogging';
import CourseListRow from './CourseListRow/CourseListRow';
import { selectCourse, unSelectCourse } from '../../features/courses/coursesSlice';

function CourseList() {
  const courses = useSelector((state) => state.courses.courses) ?? [];
  const dispatch = useDispatch();

  const onChangeRow = (id, checked) => {
    if (checked) {
      dispatch(selectCourse(id));
    } else {
      dispatch(unSelectCourse(id));
    }
  };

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
            {courses.map(({
              id, name, credit, isSelected,
            }) => (
              <CourseListRow
                key={id}
                id={id}
                textFirstCell={name}
                textSecondCell={credit}
                isSelected={isSelected}
                onChangeRow={onChangeRow}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default WithLogging(CourseList);
