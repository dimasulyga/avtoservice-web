import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import type { FunctionComponent } from "../../common/types";
import { getToken, useAuthStore } from "../../store/auth";

const links = [
	{ to: "/orders", label: "Замовлення" },
	{ to: "/clients", label: "Клієнти" },
	{ to: "/cars", label: "Автомобілі" },
	{ to: "/services", label: "Послуги" },
	{ to: "/employees", label: "Працівники" },
];

export const Layout = (): FunctionComponent => {
	const token = useAuthStore((state) => state.token);
	const email = useAuthStore((state) => state.email);
	const logout = useAuthStore((state) => state.logout);
	const navigate = useNavigate();
	const pathname = useLocation({ select: (location) => location.pathname });

	// токен міг зникнути після 401 від сервера, тоді повертаємо на сторінку входу
	useEffect(() => {
		if (!token && !getToken() && pathname !== "/login") {
			void navigate({ to: "/login", search: { redirect: pathname } });
		}
	}, [token, navigate, pathname]);

	return (
		<div className="min-h-screen bg-slate-50">
			<header className="bg-slate-800 text-white">
				<nav className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
					<Link className="text-lg font-bold" to="/">
						Автосервіс
					</Link>
					{getToken() &&
						links.map((link) => (
							<Link
								key={link.to}
								activeProps={{ className: "text-amber-300" }}
								className="hover:text-amber-200"
								to={link.to}
							>
								{link.label}
							</Link>
						))}
					{token && (
						<div className="ml-auto flex items-center gap-3 text-sm">
							<span className="text-slate-300">{email}</span>
							<button
								className="rounded border border-slate-500 px-3 py-1 hover:bg-slate-700"
								type="button"
								onClick={logout}
							>
								Вийти
							</button>
						</div>
					)}
				</nav>
			</header>
			<main className="mx-auto max-w-6xl px-4 py-6">
				<Outlet />
			</main>
		</div>
	);
};
