
export const reportService = {

    getAll: async () => {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL
            }/placeholderApi.json`);

        if (!res.ok) {
            throw new Error('Failed to load foods');
        }

        const data = await res.json();

        return data;
    }


}