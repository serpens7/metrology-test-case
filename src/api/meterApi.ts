
export const meterApi = {
    async getMeters(limit: number, offset: number) {
        try {
            const response = await fetch(
                `/api/meters/?limit=${limit}&offset=${offset}`,
            );

            if (!response.ok) {
                console.error(
                    `Ошибка загрузки счетчиков: ${response.status} ${response.statusText}`
                );
                return { results: [], count: 0 };
            }

            const data = await response.json();
            return data || { results: [], count: 0 };
        } catch (error) {
            console.error('Ошибка при запросе счетчиков:', error);
            return { results: [], count: 0 };
        }
    },

    async getArea(id: string) {
        const response = await fetch(`/api/areas/?id=${id}`);

        if (!response.ok) {
            throw new Error('Ошибка загрузки адреса');
        }

        const data = await response.json();

        return data.results?.[0];
    },

    async deleteMeter(id: string) {
        const response = await fetch(`/api/meters/${id}/`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error(response.statusText);
        }
    },
};