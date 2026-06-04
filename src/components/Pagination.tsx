import { observer } from 'mobx-react-lite';

export const Pagination = observer(
  ({ store }: any) => {
    return (
      <div className="pagination">
        <button
          disabled={store.page === 1}
          onClick={() =>
            store.setPage(
              store.page - 1,
            )
          }
        >
          Назад
        </button>

        <span>
          {store.page} /{' '}
          {store.pagesCount}
        </span>

        <button
          disabled={
            store.page >=
            store.pagesCount
          }
          onClick={() =>
            store.setPage(
              store.page + 1,
            )
          }
        >
          Вперед
        </button>
      </div>
    );
  },
);