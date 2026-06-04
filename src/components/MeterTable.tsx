import { observer } from 'mobx-react-lite';
import { MeterRow } from './MeterRow';

export const MeterTable = observer(
  ({ store }: any) => {
    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>№</th>
              <th>Тип</th>
              <th>Дата установки</th>
              <th>Автоматический</th>
              <th>Текущие показания</th>
              <th>Адрес</th>
              <th>Примечание</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {store.rows.map(
              (row: any) => (
                <MeterRow
                  key={row.id}
                  row={row}
                  onDelete={() =>
                    store.deleteMeter(
                      row.id,
                    )
                  }
                />
              ),
            )}
          </tbody>
        </table>
      </div>
    );
  },
);