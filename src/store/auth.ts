import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
	token: string | null;
	email: string | null;
	login: (token: string, email: string) => void;
	setToken: (token: string) => void;
	logout: () => void;
};

export const useAuthStore = create<AuthState>()(
	persist(
		(set) => ({
			token: null,
			email: null,
			login: (token, email): void => {
				set({ token, email });
			},
			setToken: (token): void => {
				set({ token });
			},
			logout: (): void => {
				set({ token: null, email: null });
			},
		}),
		{ name: "avtoservice-auth" }
	)
);

// токен з .env залишено для розробки, основний спосіб це вхід через /login
export const getToken = (): string | null =>
	useAuthStore.getState().token ??
	(import.meta.env.VITE_API_AUTH_TOKEN || null);
