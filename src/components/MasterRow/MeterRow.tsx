import { DeleteIcon } from '../../assets/icons/TrashIcon';
import type { Meter } from '../../types/Meter';
import { METER_ICON_MAP } from '../../utils/meterTypes';
import { classNames } from '../../utils/classNames';
import { formatDate } from '../../utils/date';
import styles from './MeterRow.module.scss';

type IProps = {
  row: Meter;
  onDelete: () => void;
};

export const MeterRow = ({ row, onDelete }: IProps) => {
  return (
    <tr className={styles.row}>
      <td className={styles.cell}>{row.number}</td>
      <td className={styles.cell}>
        <div className={styles.typeCell}>
          {(() => {
            const IconComponent =
              METER_ICON_MAP[row.meterType as keyof typeof METER_ICON_MAP];
            return IconComponent ? (
              <span style={{ display: 'flex', alignItems: 'center' }}>
                <IconComponent />
              </span>
            ) : null;
          })()}
          <span>{row.type}</span>
        </div>
      </td>
      <td className={styles.cell}>{formatDate(row.installationDate)}</td>
      <td className={styles.cell}>{row.automatic}</td>
      <td className={styles.cell}>{row.value}</td>
      <td className={styles.cell}>{row.address}</td>
      <td className={styles.cell}>{row.description}</td>
      <td className={classNames(styles.cell)}>
        <button
          className={styles.deleteBtn}
          onClick={onDelete}
          aria-label="Удалить счетчик"
        >
          <DeleteIcon />
        </button>
      </td>
    </tr>
  );
};
