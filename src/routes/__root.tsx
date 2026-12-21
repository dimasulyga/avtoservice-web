import { createRootRoute, redirect } from "@tanstack/react-router";
import { Layout } from "../components/layout/Layout";
import { getToken } from "../store/auth";

export const Route = createRootRoute({
	beforeLoad: ({ location }) => {
		if (!getToken() && location.pathname !== "/login") {
			// redirect у TanStack Router саме кидається, так написано в документації
			// eslint-disable-next-line @typescript-eslint/only-throw-error
			throw redirect({ to: "/login", search: { redirect: location.href } });
		}
	},
	component: Layout,
});
