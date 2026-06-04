import type { Meter } from '../types/Meter';
import { formatDate } from '../utils/date';

type IProps = {
  row: Meter;
  onDelete: () => void;
};
export const MeterRow = ({ row, onDelete }: IProps) => {
  return (
    <tr>
      <td>{row.number}</td>

      <td>{row.type}</td>

      <td>{formatDate(row.installationDate)}</td>

      <td>{row.automatic}</td>

      <td>{row.value}</td>

      <td>{row.address}</td>

      <td>{row.description}</td>

      <td>
        <button
          className="deleteBtn"
          onClick={onDelete}
          aria-label="Удалить счетчик"
        >
          🗑
        </button>
      </td>
    </tr>
  );
};
