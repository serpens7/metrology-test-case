import { useEffect, useMemo } from 'react';
import { MeterStore } from './store/MeterStore';
import { MeterTable } from './components/MeterTable';
import { Pagination } from './components/Pagination';

export default function App() {
  const store = useMemo(
    () =>
      MeterStore.create({
        meters: [],
        areas: {},
        page: 1,
        limit: 20,
        total: 0,
        loading: false,
      }),
    [],
  );

  useEffect(() => {
    store.loadMeters();
  }, []);

  return (
    <div>
      <MeterTable store={store} />
      <Pagination store={store} />
    </div>
  );
}