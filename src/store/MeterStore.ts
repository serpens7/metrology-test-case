import { flow, types, type Instance } from 'mobx-state-tree';
import { meterApi } from '../api/meterApi';
import { METER_TYPE_MAP, formatBoolean, formatAddress } from '../utils/meterTypes';

export type IMeterStore = Instance<
    typeof MeterStore
>;

const AreaModel = types.model({
    id: types.string,
    str_number_full: types.maybeNull(types.string),
    house: types.model({
        id: types.string,
        address: types.maybeNull(types.string),
    }),
});

const MeterModel = types.model({
    id: types.string,
    _type: types.array(types.string),

    area: types.model({
        id: types.string,
    }),

    is_automatic: types.maybeNull(types.boolean),
    description: types.maybeNull(types.string),
    installation_date: types.maybeNull(
        types.string,
    ),
    initial_values: types.array(types.number),
});

export const MeterStore = types
    .model({
        meters: types.array(MeterModel),
        areas: types.map(AreaModel),
        page: 1,
        limit: 20,
        total: 0,
        loading: false,
    })
    .views((self) => ({
        get pagesCount() {
            return Math.ceil(
                self.total / self.limit,
            );
        },

        get rows() {
            return self.meters.map(
                (meter, index) => {
                    const area =
                        self.areas.get(meter.area.id);

                    return {
                        id: meter.id,

                        number:
                            (self.page - 1) *
                            self.limit +
                            index +
                            1,

                        meterType: meter._type[0],

                        type:
                            METER_TYPE_MAP[meter._type[0]] ||
                            'Неизвестно',

                        installationDate:
                            meter.installation_date,

                        automatic:
                            formatBoolean(meter.is_automatic),

                        value:
                            meter.initial_values[0] ??
                            '-',

                        description:
                            meter.description,

                        address: formatAddress(
                            area?.house?.address,
                            area?.str_number_full,
                        ),
                    };
                },
            );
        },
    }))
    .actions((self) => {
        const loadAreas = flow(function* (ids: string[]) {
            const missingIds = ids.filter(
                (id) => !self.areas.has(id),
            );

            const areas = yield Promise.all(
                missingIds.map((id) =>
                    meterApi.getArea(id),
                ),
            );

            areas.forEach((area: Instance<typeof AreaModel> | null) => {
                if (area) {
                    self.areas.set(area.id, area);
                }
            });
        });

        const loadMeters = flow(function* () {
            self.loading = true;
            try {
                const data =
                    yield meterApi.getMeters(
                        self.limit,
                        (self.page - 1) *
                        self.limit,
                    );

                self.total = data?.count ?? 0;
                self.meters.replace(
                    data?.results ?? [],
                );

                if (data?.results && Array.isArray(data.results)) {
                    yield loadAreas(
                        data.results.map(
                            (x: Instance<typeof MeterModel>) => x.area.id,
                        ),
                    );
                }
            } catch (error) {
                console.error('Ошибка при загрузке счетчиков:', error);
                self.total = 0;
                self.meters.replace([]);
            } finally {
                self.loading = false;
            }
        });

        const deleteMeter = flow(
            function* (id: string) {
                yield meterApi.deleteMeter(id);

                if (
                    self.rows.length === 1 &&
                    self.page > 1
                ) {
                    self.page -= 1;
                }

                yield loadMeters();
            },
        );

        function setPage(page: number) {
            self.page = page;
            loadMeters();
        }

        return {
            loadMeters,
            deleteMeter,
            setPage,
        };
    });