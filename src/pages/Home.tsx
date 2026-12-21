import { Link } from "@tanstack/react-router";
import type { FunctionComponent } from "../common/types";

const sections = [
	{
		to: "/orders",
		title: "Замовлення",
		text: "Запис на ремонт, статуси, роботи",
	},
	{ to: "/clients", title: "Клієнти", text: "Контакти і автомобілі клієнтів" },
	{ to: "/cars", title: "Автомобілі", text: "VIN, номер, історія ремонтів" },
	{ to: "/services", title: "Послуги", text: "Прейскурант за категоріями" },
	{
		to: "/employees",
		title: "Працівники",
		text: "Приймальники, механіки, діагности",
	},
];

export const Home = (): FunctionComponent => (
	<div>
		<h1 className="mb-2 text-3xl font-bold text-slate-800">Автосервіс</h1>
		<p className="mb-6 text-slate-600">
			Облік клієнтів, автомобілів, послуг і замовлень. Дані беруться з
			avtoservice-api.
		</p>
		<div className="grid grid-cols-3 gap-4">
			{sections.map((section) => (
				<Link
					key={section.to}
					className="rounded bg-white p-5 shadow hover:shadow-md"
					to={section.to}
				>
					<h2 className="mb-1 text-lg font-semibold text-blue-700">
						{section.title}
					</h2>
					<p className="text-sm text-slate-600">{section.text}</p>
				</Link>
			))}
		</div>
	</div>
);
