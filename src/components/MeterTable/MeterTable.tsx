import { observer } from 'mobx-react-lite';
import type { Meter } from '../../types/Meter';
import { MeterRow } from '../MasterRow/MeterRow';
import styles from './MeterTable.module.scss';

type MeterTableProps = {
  store: {
    rows: Meter[];
    loading: boolean;
    deleteMeter: (id: string) => void;
  };
};

export const MeterTable = observer(({ store }: MeterTableProps) => {
  return (
    <div className={styles.tableWrapper}>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.cell}>№</th>
              <th className={styles.cell}>Тип</th>
              <th className={styles.cell}>Дата установки</th>
              <th className={styles.cell}>Автоматический</th>
              <th className={styles.cell}>Показания</th>
              <th className={styles.cell}>Адрес</th>
              <th className={styles.cell}>Примечание</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {store.rows.map((row: Meter) => (
              <MeterRow
                key={row.id}
                row={row}
                onDelete={() => store.deleteMeter(row.id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
});
