import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { authService } from "../services/AuthService";
import type { User } from "../types/User";

interface IAuthStore {
    user: User | null,
    isAuthenticated: boolean,
    login: (formData) => void
    logout: () => void
}



const users = await authService.getAll();


export const useAuthStore = create<IAuthStore>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,
            login: (formData) => {
                const user = users.find((user: User) => (
                    user.password === formData.password && user.email === formData.email
                ));

                if (user) {
                    return set({ user: user, isAuthenticated: true })

                }
            },
            logout: () => (set({ user: null, isAuthenticated: false }))
        }),
        {
            name: 'authenticated', // name of the item in the storage (must be unique)
            storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
        },
    ),
)
