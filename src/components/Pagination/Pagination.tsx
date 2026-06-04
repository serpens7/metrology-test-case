import { observer } from 'mobx-react-lite';
import styles from './Pagination.module.scss';
import { getPages } from '../../utils/paginationGetPages';

type Props = {
  store: {
    page: number;
    pagesCount: number;
    setPage: (page: number) => void;
  };
};

export const Pagination = observer(({ store }: Props) => {
  const pages = getPages(store.page, store.pagesCount);

  return (
    <div className={styles.pagination}>
      {pages.map((item, index) => {
        if (item === '...') {
          return (
            <span key={`dots-${index}`} className={styles.dots}>
              ...
            </span>
          );
        }

        return (
          <button
            key={item}
            className={item === store.page ? styles.active : styles.page}
            onClick={() => store.setPage(item as number)}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
});
