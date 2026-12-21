import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "../common/types";

export const Home = (): FunctionComponent => (
	<div className="rounded bg-white p-8 shadow">
		<h1 className="mb-2 text-3xl font-bold text-slate-800">Автосервіс</h1>
		<p className="mb-6 text-slate-600">
			Облік клієнтів, автомобілів, послуг і замовлень. Дані беруться з
			avtoservice-api.
		</p>
		<div className="flex gap-4">
			<Link className="text-blue-600 underline" to="/clients">
				Клієнти
			</Link>
		</div>
	</div>
);
