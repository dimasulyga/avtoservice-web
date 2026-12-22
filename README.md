# Avtoservice Web

Лабораторна робота № 8 з дисципліни «Конструювання програмного забезпечення»
(full-stack застосунок, частина 2: користувацький інтерфейс).
Виконав студент групи ІПЗ-3.01 Сулига Дмитро.

Фронтенд для [avtoservice-api](https://github.com/GITHUB_USER/avtoservice-api) з
лабораторних № 5 і № 6. Через інтерфейс можна вести клієнтів, їхні автомобілі,
прейскурант послуг, працівників і замовлення-наряди з переліком робіт.

Проєкт створено на основі
[se-frontend-boilerplate](https://github.com/University-of-Intelligent-Technologies/se-frontend-boilerplate)
(Vite, React 19, TypeScript, Tailwind CSS 4, TanStack Router і Query, React Hook Form,
Zod, Zustand, Vitest, Playwright). До бойлерплейта додано Axios.

## Запуск

Спочатку треба запустити бекенд (див. README avtoservice-api), він має працювати на
`http://localhost:4000/v1`. Далі:

```bash
pnpm install
pnpm dev          # http://localhost:5173
```

Змінні оточення лежать у `.env`:

```env
VITE_API_BASE_URL="http://localhost:4000/v1"
VITE_API_AUTH_TOKEN=""
```

`VITE_API_AUTH_TOKEN` можна залишити порожнім, бо в застосунку є сторінка входу.
Якщо вписати туди токен (наприклад у `.env.local`), сторінки працюватимуть і без
входу, це зручно під час розробки. Для входу підходять тестові користувачі з
сидів бекенда (`admin@admin.com`, пароль `pass1`).

Інші команди:

```bash
pnpm lint src         # ESLint
pnpm build            # tsc і збірка в dist/
pnpm test:unit        # Vitest, тести Zod-схем
pnpm test:e2e         # Playwright, потрібні запущені бекенд і pnpm dev
```

## Що зроблено

| Сторінка | Маршрут | Що вміє |
|---|---|---|
| Вхід | `/login` | форма email і пароль, токен зберігається в Zustand, після входу повертає на сторінку, з якої перекинуло |
| Головна | `/` | посилання на розділи |
| Замовлення | `/orders` | список з фільтром за статусом (`?status=...` у URL), сума кожного замовлення і загальна сума, видалення |
| Нове замовлення | `/orders/new` | вибір автомобіля і приймальника, дата візиту, пробіг, скарга |
| Замовлення № N | `/orders/$orderId` | зміна статусу, дати, приймальника, пробігу; таблиця робіт з механіками; додавання і видалення послуг; підсумок до сплати |
| Клієнти | `/clients`, `/clients/new`, `/clients/$clientId` | список з номерами авто клієнта, створення, редагування, видалення |
| Автомобілі | `/cars`, `/cars/new`, `/cars/$carId` | список з власником, форма з вибором власника, історія замовлень на сторінці авто |
| Послуги | `/services`, `/services/new`, `/services/$serviceId` | фільтр за категорією, ціна і нормогодини |
| Працівники | `/employees`, `/employees/new`, `/employees/$employeeId` | посада, телефон, дата прийому |

Без токена будь-яка сторінка перекидає на `/login`. Під час завантаження даних
показується індикатор, помилки сервера виводяться над формою, а помилки окремих
полів (з `errorsValidation` бекенда) показуються під відповідними полями.

## Структура

```
src/
  common/api.ts            екземпляр Axios та інтерсептори
  common/forms.ts          перенесення помилок сервера в поля форми
  components/layout/       шапка з навігацією і кнопкою виходу
  components/ui/           Loader, ErrorMessage, FormField, PageHeader
  features/<сутність>/
    types.ts               типи відповіді API
    schema.ts              Zod-схема форми
    api.ts                 хуки TanStack Query
    <Сутність>Form.tsx     форма на React Hook Form
    ...Page.tsx            сторінки списку, створення і редагування
  features/auth/           сторінка входу
  routes/                  файлові маршрути TanStack Router
  store/auth.ts            Zustand-стор з токеном
e2e/auth.spec.ts           тести Playwright
```

У файлах маршрутів лежить тільки `createFileRoute`, а самі сторінки знаходяться в
`features`. Так зручніше, і ESLint не свариться на `react-refresh/only-export-components`.

## Основні частини коду

### Axios

Один екземпляр на весь застосунок. Перед кожним запитом підставляється токен, після
відповіді береться оновлений токен із заголовка `token` (бекенд з бойлерплейта
видає новий токен на кожен запит), а помилки приводяться до класу `ApiError`.

```ts
export const api = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL,
	headers: { "Content-Type": "application/json" },
	timeout: 10_000,
});

api.interceptors.request.use((config) => {
	const token = getToken();
	if (token) {
		config.headers.Authorization = token;
	}
	return config;
});

api.interceptors.response.use(
	(response) => {
		const newToken = response.headers["token"] as string | undefined;
		if (newToken && useAuthStore.getState().token) {
			useAuthStore.getState().setToken(newToken);
		}
		return response;
	},
	(error: AxiosError<ErrorBody>) => {
		if (error.response?.status === 401 && useAuthStore.getState().token) {
			useAuthStore.getState().logout();
		}
		// ... далі збираються errorsValidation у fieldErrors і текст помилки
	}
);
```

### TanStack Query

Для кожної сутності є свої хуки в `features/<сутність>/api.ts`. Ключ запиту містить
фільтр, тому при зміні статусу дані підтягуються заново, а після мутацій кеш
інвалідовується.

```ts
export const useOrders = (status?: string): UseQueryResult<Array<Order>> =>
	useQuery({
		queryKey: ["orders", { status }],
		queryFn: async () => {
			const response = await api.get<ApiResponse<Array<Order>>>("/orders", {
				params: status ? { status } : {},
			});
			return response.data.data;
		},
	});

export const useAddOrderService = (orderId: number) => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: async (values: OrderItemValues) => {
			const response = await api.post(`/orders/${orderId}/services`, {
				service_id: Number(values.service_id),
				mechanic_id: toId(values.mechanic_id),
				quantity: Number(values.quantity),
			});
			return response.data.data;
		},
		onSuccess: () => refresh(queryClient),
	});
};
```

### TanStack Router

Маршрути файлові, `routeTree.gen.ts` генерує плагін Vite. Фільтр статусу зберігається
в search-параметрах і перевіряється Zod, тому посилання на відфільтрований список
можна скопіювати.

```ts
const searchSchema = z.object({
	status: z.enum(ORDER_STATUSES).optional().catch(undefined),
});

export const Route = createFileRoute("/orders/")({
	validateSearch: (search) => searchSchema.parse(search),
	component: OrdersListPage,
});
```

```ts
const { status } = useSearch({ from: "/orders/" });
const navigate = useNavigate({ from: "/orders/" });
// ...
void navigate({ search: { status: value } });
```

### Форми: React Hook Form і Zod

Правила в схемах повторюють валідацію бекенда (лабораторна № 6), тому більшість
помилок видно ще до відправки. Те, що можна перевірити тільки на сервері (наприклад,
що такий VIN уже є), приходить у `errorsValidation` і через `applyServerErrors`
потрапляє під потрібне поле.

```ts
export const orderSchema = z.object({
	car_id: z.string().min(1, "Оберіть автомобіль"),
	receptionist_id: z.string(),
	planned_date: z
		.string()
		.min(1, "Вкажіть дату")
		.refine((value) => value >= today(), "Дата не може бути в минулому"),
	mileage,
	complaint,
});
```

```ts
export const applyServerErrors = <T extends FieldValues>(
	error: unknown,
	setError: UseFormSetError<T>
): void => {
	if (error instanceof ApiError) {
		for (const [field, message] of Object.entries(error.fieldErrors)) {
			setError(field as Path<T>, { type: "server", message });
		}
	}
};
```

### Вхід і Zustand

Токен і email лежать у сторі з `persist`, тому після перезавантаження сторінки вхід
не злітає. Перевірка доступу зроблена в `beforeLoad` кореневого маршруту.

```ts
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
```

```ts
export const Route = createRootRoute({
	beforeLoad: ({ location }) => {
		if (!getToken() && location.pathname !== "/login") {
			throw redirect({ to: "/login", search: { redirect: location.href } });
		}
	},
	component: Layout,
});
```

## Скриншоти

### Вхід

Спроба відкрити `/orders?status=В роботі` без входу перекидає на сторінку входу,
адреса сторінки зберігається в параметрі `redirect`:

![Перенаправлення на вхід](docs/screenshots/lab8/01_login_redirect.png)

Порожня форма, помилки Zod:

![Помилки Zod на формі входу](docs/screenshots/lab8/02_login_zod_errors.png)

Неправильний пароль, сервер повернув 404:

![Помилка входу](docs/screenshots/lab8/03_login_server_error.png)

Після входу (для знімка через протокол DevTools додано мережеву затримку 2,5 с) видно індикатор завантаження:

![Індикатор завантаження](docs/screenshots/lab8/04_orders_loading.png)

Дані завантажились, фільтр «В роботі» узятий з адреси, з якої перекинуло на вхід:

![Замовлення з фільтром](docs/screenshots/lab8/05_orders_filter_after_login.png)

### Замовлення

Усі замовлення із загальною сумою:

![Усі замовлення](docs/screenshots/lab8/06_orders_all.png)

Нове замовлення: дата в минулому, пробіг з літерами, коротка скарга, не вибрано авто:

![Помилки Zod на формі замовлення](docs/screenshots/lab8/07_order_new_zod_errors.png)

Заповнена форма і створене замовлення:

![Заповнена форма](docs/screenshots/lab8/08_order_new_filled.png)

![Створене замовлення](docs/screenshots/lab8/09_order_created.png)

Кількість 0 у формі додавання послуги:

![Помилка кількості](docs/screenshots/lab8/10_add_service_zod_error.png)

Додано дві послуги з механіками, статус змінено на «Прийнято»:

![Замовлення з роботами](docs/screenshots/lab8/11_order_services_saved.png)

### Помилка валідації з сервера

VIN проходить перевірку Zod, але такий автомобіль уже є в базі. Бекенд повернув 400 з
`errorsValidation`, і повідомлення з'явилось під полем VIN:

![Помилка з сервера](docs/screenshots/lab8/12_car_server_validation.png)

### Інші сторінки

![Клієнти](docs/screenshots/lab8/13_clients_list.png)

![Автомобілі](docs/screenshots/lab8/14_cars_list.png)

![Послуги](docs/screenshots/lab8/15_services_list.png)

![Працівники](docs/screenshots/lab8/16_employees_list.png)

![Головна](docs/screenshots/lab8/17_home.png)

### DevTools

Вкладка Network, фільтр Fetch/XHR, запит списку з фільтром статусу:

![Network](docs/screenshots/lab8/18_devtools_network.png)

Заголовок відповіді `token` з новим токеном (його бере інтерсептор):

![Заголовок token](docs/screenshots/lab8/19_devtools_token_header.png)

Заголовок запиту `Authorization`, який додає Axios:

![Заголовок Authorization](docs/screenshots/lab8/20_devtools_authorization.png)

Тіло відповіді (DTO з лабораторної № 6):

![Preview](docs/screenshots/lab8/21_devtools_preview.png)

Стан Zustand у Local Storage:

![Local Storage](docs/screenshots/lab8/22_devtools_localstorage_zustand.png)

### Перевірки і тести

![Lint, tsc, build](docs/screenshots/lab8/23_lint_typecheck_build.png)

![Vitest](docs/screenshots/lab8/24_vitest.png)

![Playwright](docs/screenshots/lab8/25_playwright_e2e.png)

## Docker і CI

`Dockerfile` збирає застосунок через pnpm і віддає `dist` через nginx, адреса API
передається аргументом `VITE_API_BASE_URL`. Workflow `.github/workflows/ci.yml` запускає
лінтер, `tsc`, тести Vitest і збірку, а для тегів `v*` публікує образ у GitHub
Container Registry. Запуск усього стеку описано в
[avtoservice-deploy](https://github.com/GITHUB_USER/avtoservice-deploy).

## Проблеми, які трапились

1. Правило `camelcase` з конфігурації ESLint бойлерплейта не пропускало поля з API
   (`full_name`, `plate_number` і т.д.). Бекенд віддає snake_case, тому правило
   налаштовано так: `["error", { properties: "never", ignoreDestructuring: true }]`.
2. У формі редагування автомобіля `select` власника відкривався порожнім. Значення
   за замовчуванням передавалось у форму раніше, ніж приходив список клієнтів, і
   браузер не мав такого `option`. Тепер форма рендериться тільки після завантаження
   списку, так само зроблено для приймальників у замовленні.
3. Якщо оголошувати компонент сторінки прямо у файлі маршруту, ESLint видавав
   `react-refresh/only-export-components` і `no-use-before-define`. Сторінки
   перенесено в `features`, а параметри беруться через `useParams({ from: ... })`.
4. Після першої версії входу параметр `redirect` губився. Виявилось, що `useEffect`
   у `Layout` бачив порожній токен і ще раз переходив на `/login` без параметрів.
   Додано перевірку, що ми вже на сторінці входу.
5. Шаблонний тест Playwright відкривав playwright.dev і з цим застосунком пов'язаний
   не був. Його замінено на свої сценарії. Playwright також повідомив, що його браузер не
   встановлено, тому в конфігурацію додано змінну `CHROMIUM_PATH`, через яку можна
   вказати вже встановлений Chromium.
6. У консолі є попередження, що `@tanstack/router-devtools` перейменовано на
   `@tanstack/react-router-devtools`. Пробував замінити пакет, але нова версія
   devtools потребує новішого `@tanstack/router-core`, і сторінка падала з помилкою
   імпорту. Залишив пакет з бойлерплейта.
7. Помилки бекенда англійською. Щоб у інтерфейсі було зрозуміло, інтерсептор додає
   український текст за кодом відповіді («Такий запис уже існує», «Недостатньо прав
   для цієї дії»), а текст сервера показується в дужках.
