const headerRowClass = 'bg-table-header opacity-66';
const rowClass = 'bg-table-rows opacity-45';
const cellClass = 'border border-gray-400';

function CourseListRow({
  isHeader = false,
  textFirstCell = '',
  textSecondCell = null,
  id = null,
  isSelected,
  isChecked,
  onChangeRow,
  changeRow,
}) {
  if (isHeader) {
    if (textSecondCell === null) {
      return (
        <tr className={headerRowClass}>
          <th colSpan="2" className={cellClass}>{textFirstCell}</th>
        </tr>
      );
    }
    return (
      <tr className={headerRowClass}>
        <th className={cellClass}>{textFirstCell}</th>
        <th className={cellClass}>{textSecondCell}</th>
      </tr>
    );
  }

  const checked = Boolean(isSelected ?? isChecked);
  const handleChange = (event) => {
    const handler = onChangeRow ?? changeRow;
    if (typeof handler === 'function') {
      handler(id, event.target.checked);
    }
  };

  return (
    <tr className={rowClass}>
      <td className={`${cellClass} pl-2`}>
        <input
          type="checkbox"
          className="mr-2"
          checked={checked}
          onChange={handleChange}
        />
        {textFirstCell}
      </td>
      <td className={`${cellClass} pl-2`}>{textSecondCell}</td>
    </tr>
  );
}

export default CourseListRow;
