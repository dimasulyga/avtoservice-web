import { Link, Outlet } from "@tanstack/react-router";
import type { FunctionComponent } from "../../common/types";

const links = [
	{ to: "/orders", label: "Замовлення" },
	{ to: "/clients", label: "Клієнти" },
	{ to: "/cars", label: "Автомобілі" },
	{ to: "/services", label: "Послуги" },
	{ to: "/employees", label: "Працівники" },
];

export const Layout = (): FunctionComponent => (
	<div className="min-h-screen bg-slate-50">
		<header className="bg-slate-800 text-white">
			<nav className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
				<Link className="text-lg font-bold" to="/">
					Автосервіс
				</Link>
				{links.map((link) => (
					<Link
						key={link.to}
						activeProps={{ className: "text-amber-300" }}
						className="hover:text-amber-200"
						to={link.to}
					>
						{link.label}
					</Link>
				))}
			</nav>
		</header>
		<main className="mx-auto max-w-6xl px-4 py-6">
			<Outlet />
		</main>
	</div>
);
