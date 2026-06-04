import { flow, types } from 'mobx-state-tree';
import { meterApi } from '../api/meterApi';

const AreaModel = types.model({
    id: types.string,
    str_number_full: types.maybeNull(types.string),
    house: types.frozen(),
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

                        type:
                            meter._type[0] ===
                                'ColdWaterAreaMeter'
                                ? 'ХВС'
                                : 'ГВС',

                        installationDate:
                            meter.installation_date,

                        automatic:
                            meter.is_automatic
                                ? 'Да'
                                : 'Нет',

                        value:
                            meter.initial_values[0] ??
                            '-',

                        description:
                            meter.description,

                        address: area
                            ? `${area.house.address}, ${area.str_number_full}`
                            : 'Загрузка...',
                    };
                },
            );
        },
    }))
    .actions((self) => {
        const loadAreas = flow(
            function* (ids: string[]) {
                const missingIds = ids.filter(
                    (id) => !self.areas.has(id),
                );

                if (!missingIds.length) {
                    return;
                }

                const data =
                    yield meterApi.getAreas(
                        missingIds,
                    );

                data.results.forEach(
                    (area: any) => {
                        self.areas.set(
                            area.id,
                            area,
                        );
                    },
                );
            },
        );

        const loadMeters = flow(function* () {
            self.loading = true;

            try {
                const data =
                    yield meterApi.getMeters(
                        self.limit,
                        (self.page - 1) *
                        self.limit,
                    );

                self.total = data.count;

                self.meters.replace(
                    data.results,
                );

                yield loadAreas(
                    data.results.map(
                        (x: any) => x.area.id,
                    ),
                );
            } finally {
                self.loading = false;
            }
        });

        const deleteMeter = flow(
            function* (id: string) {
                yield meterApi.deleteMeter(id);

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