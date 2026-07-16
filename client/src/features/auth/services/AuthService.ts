


export const authService = {

    getAll: async () => {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL
            }/src/features/auth/data/mockUsers.json`);

        if (!res.ok) {
            throw new Error('Failed to load foods');
        }

        const data = await res.json();

        return data;
    }


}