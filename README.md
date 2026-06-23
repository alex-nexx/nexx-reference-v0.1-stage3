# NEXX.business — Reference Build

Эталонная UI-копия NEXX.business на боевом стеке. **Назначение:** твоя первичная копия для просмотра/валидации (с Ильёй) и последующей передачи разработчикам как **основа**, которую они копируют в реальный проект. Это не сам боевой репозиторий — это reference.

## Стек
- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (токены NEXX в `tailwind.config.ts`)
- **Geist / Geist Mono** (пакет `geist`)

## Запуск
```bash
npm install
npm run dev      # http://localhost:3000
# прод-сборка:
npm run build && npm start
```

## Чем это лучше HTML-мокапа
- **Правка экрана = правка одного файла** (`src/app/.../page.tsx`), а не всего файла.
- **Правка топбара/сайдбара = один компонент** → меняется на всех экранах.
- **Переходы настоящие** (роутинг) — кликаешь меню → реально открывается экран. Поведение проверяется по-настоящему.
- **Версии — через git** (коммиты), а не `v1_0/v2_0` в имени.

## Структура
```
src/
  app/
    layout.tsx                 корневой layout (шрифты, globals)
    globals.css
    (marketplace)/             публичный слой (Topbar)
      page.tsx                 ГЛАВНАЯ (5 режимов, переключатель предпросмотра)
      catalog/ services/ companies/ app-market/ partners/ lots/
    onboarding/                регистрация + шаги (без глобального меню)
    app/                       workspace (Topbar + Sidebar)
      layout.tsx               переключает chrome: workspace vs RestoAudit (app-контекст)
      pulse/ procurement/ sales/ customers/ people/ finance/ settings/ restoaudit/
  components/
    chrome/  Topbar · Sidebar (company+mode switcher) · ScreenNav (навигатор по экранам)
    ui/      Button · Badge · StatusTag · Card · SectionHead
  lib/
    screens.ts                 карта экранов = источник для навигации/роутинга
```

## Навигационная модель
- **Верхний бар** = маркетплейс (публичный): Каталог товаров · услуг · Компании · App Market · Партнёры. Правая зона: гость → Войти/Регистрация; залогинен → `⊞ My Dashboard` + профиль.
- **Левый сайдбар** = workspace (приватный): переключатель компании + переключатель режима (Buyer/Supplier/Service/Vendor) + домены + приложения + настройки.
- **RestoAudit** — контекст «открытое приложение»: свой бар, без маркетплейс-меню (см. `app/layout.tsx`).

## Реализовано целиком (эталон качества)
`/` Главная (5 режимов) · `/catalog` · `/app/pulse` · `/app/procurement/orders` · `/app/restoaudit/dashboard`.

Остальные ~46 маршрутов — **страницы-заглушки** с готовым layout и навигацией (переходы работают). Их добивают по мокапу.

## Как добавить/доделать экран
1. Открыть нужный `page.tsx` (путь по `src/lib/screens.ts`).
2. Заменить `<Placeholder/>` на реальную верстку, используя примитивы из `@/components/ui` и токены Tailwind (`bg-ink`, `text-edge`, `border-line`, `bg-lot-soft`…).
3. Сверяться с `NEXX_Full_Mockup_v1_0.html` (тот же `id` экрана) и `SCREEN_MAP.md`.

## Навигатор по экранам
Кнопка **☰ Экраны** (вверху справа) — список всех экранов по фазам, ведёт на реальные маршруты. Тусклые пункты = заглушки.

## Сопроводительные документы
- `DESIGN_TOKENS.md` — токены и UI-конвенции
- `SCREEN_MAP.md` — карта 55 экранов + навигационная модель + открытые вопросы
- `NEXX_Full_Mockup_v1_0.html` — исходный статичный мокап (референс верстки)
