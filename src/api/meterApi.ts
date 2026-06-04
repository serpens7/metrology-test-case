const BASE_URL =
    'https://showroom.eis24.me/c300/api/v4/test';

export const meterApi = {
    async getMeters(limit: number, offset: number) {
        const response = await fetch(
            `${BASE_URL}/meters/?limit=${limit}&offset=${offset}`,
        );

        return response.json();
    },

    async getAreas(ids: string[]) {
        const response = await fetch(
            `${BASE_URL}/areas/?id__in=${ids.join(',')}`,
        );

        return response.json();
    },

    async deleteMeter(id: string) {
        await fetch(
            `${BASE_URL}/meters/${id}/`,
            {
                method: 'DELETE',
            },
        );
    },
};