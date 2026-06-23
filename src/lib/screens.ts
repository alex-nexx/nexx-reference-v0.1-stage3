// Карта экранов NEXX.business — источник для навигации и роутинга.
// Соответствует SCREEN_MAP.md. exemplar=true — экран реализован целиком; иначе страница-заглушка с layout.

export type Screen = { id: string; label: string; path: string; exemplar?: boolean };
export type Phase = { group: string; layer: "public" | "onboarding" | "workspace" | "app"; screens: Screen[] };

export const PHASES: Phase[] = [
  {
    group: "Главная",
    layer: "public",
    screens: [{ id: "home", label: "Главная (5 режимов)", path: "/", exemplar: true }],
  },
  {
    group: "Public · Вход / Auth",
    layer: "public",
    screens: [
      { id: "auth-login", label: "Вход", path: "/auth/login", exemplar: true },
      { id: "auth-register", label: "Регистрация", path: "/auth/register", exemplar: true },
      { id: "auth-verify", label: "Подтверждение e-mail", path: "/auth/verify-email", exemplar: true },
      { id: "auth-reset", label: "Сброс пароля", path: "/auth/password-reset", exemplar: true },
      { id: "auth-reset-set", label: "Новый пароль", path: "/auth/password-reset/set", exemplar: true },
      { id: "auth-invite", label: "Приглашение в команду", path: "/auth/invitation", exemplar: true },
      { id: "rel-confirm", label: "Подтверждение связи · email", path: "/relationship-confirm", exemplar: true },
    ],
  },
  {
    group: "Регистрация · Онбординг",
    layer: "onboarding",
    screens: [
      { id: "onb-profile", label: "Профиль представителя", path: "/onboarding/profile" },
      { id: "onb-companies", label: "Компании (несколько)", path: "/onboarding/companies" },
      { id: "onb-integrations", label: "Интеграции", path: "/onboarding/integrations" },
      { id: "onb-suppliers", label: "Мои поставщики", path: "/onboarding/suppliers" },
      { id: "onb-confirm", label: "Подтверждение", path: "/onboarding/confirm" },
      { id: "onb-empty", label: "D3 · Базовый онбординг", path: "/onboarding/empty" },
      { id: "pulse", label: "Пульс", path: "/app/pulse", exemplar: true },
    ],
  },
  {
    group: "Каталог товаров",
    layer: "public",
    screens: [
      { id: "cat-pc1", label: "PC1 · Главная", path: "/catalog", exemplar: true },
      { id: "cat-promo", label: "Акции · 28", path: "/catalog/promo", exemplar: true },
      { id: "cat-lots", label: "Лоты и тендеры · 4", path: "/lots/mine", exemplar: true },
      { id: "cat-new", label: "Новые поставщики · 12", path: "/catalog/new", exemplar: true },
      { id: "cat-fav", label: "Избранное · 42", path: "/catalog/favorites", exemplar: true },
      { id: "cat-pc2", label: "PC2 · Категория", path: "/catalog/category" },
      { id: "cat-c1", label: "C1 · Фильтры", path: "/catalog/filters" },
      { id: "cat-product", label: "C2 · Товар", path: "/catalog/product" },
      { id: "cat-cart", label: "C3 · Корзина", path: "/catalog/cart" },
    ],
  },
  {
    group: "Лоты и тендеры",
    layer: "public",
    screens: [
      { id: "lot-detail", label: "EX2 · Лот", path: "/lots/detail" },
      { id: "lot-join", label: "EX3 · Присоединиться", path: "/lots/join" },
      { id: "lot-mine", label: "EX4 · Мои лоты", path: "/lots/mine" },
      { id: "lot-create", label: "EX5 · Создать лот", path: "/lots/create" },
    ],
  },
  {
    group: "Каталог услуг",
    layer: "public",
    screens: [
      { id: "svc-ps1", label: "PS1 · Главная", path: "/services" },
      { id: "svc-ps2", label: "PS2 · Категория", path: "/services/category" },
      { id: "svc-s1", label: "S1 · Фильтры", path: "/services/filters" },
    ],
  },
  {
    group: "Компании",
    layer: "public",
    screens: [
      { id: "comp-list", label: "C4 · База компаний", path: "/companies" },
      { id: "comp-profile", label: "C5 · Компания", path: "/companies/profile" },
      { id: "comp-ratings", label: "Рейтинги", path: "/companies/ratings" },
    ],
  },
  {
    group: "App Market",
    layer: "public",
    screens: [
      { id: "am-market", label: "AM1 · Каталог", path: "/app-market" },
      { id: "am-detail", label: "AM2 · RestoAudit", path: "/app-market/restoaudit" },
      { id: "am-wizard", label: "AM3 · Wizard", path: "/app-market/connect" },
    ],
  },
  {
    group: "Партнёры",
    layer: "public",
    screens: [
      { id: "pv-hub", label: "PH1 · Hub", path: "/partners" },
      { id: "pv-partner", label: "PH2 · Партнёр", path: "/partners/profile" },
      { id: "pv-vendor", label: "VC1 · Vendor", path: "/partners/vendor" },
    ],
  },
  {
    group: "WS · Procurement",
    layer: "workspace",
    screens: [
      { id: "proc-overview", label: "Procurement · Overview", path: "/app/procurement", exemplar: true },
      { id: "proc-orders", label: "A1 · Заказы", path: "/app/procurement/orders", exemplar: true },
      { id: "proc-recon", label: "A2 · Приёмка", path: "/app/procurement/recon" },
      { id: "proc-invoices", label: "Накладные", path: "/app/procurement/invoices", exemplar: true },
      { id: "proc-suppliers", label: "A3 · Поставщики", path: "/app/procurement/suppliers" },
      { id: "proc-analytics", label: "A4 · Аналитика", path: "/app/procurement/analytics" },
      { id: "proc-settings", label: "A5 · Настройки", path: "/app/procurement/settings" },
    ],
  },
  {
    group: "WS · Sales & Домены",
    layer: "workspace",
    screens: [
      { id: "dom-sales", label: "B1 · Sales", path: "/app/sales" },
      { id: "sales-requests", label: "Запросы на подключение", path: "/app/sales/requests" },
      { id: "sales-buyers", label: "Мои покупатели", path: "/app/sales/buyers" },
      { id: "sales-orders", label: "Входящие заказы", path: "/app/sales/orders" },
      { id: "dom-mirror", label: "F · Sales mirror", path: "/app/sales/mirror" },
      { id: "dom-customers", label: "B2 · Customers", path: "/app/customers" },
      { id: "dom-people", label: "B3 · People", path: "/app/people" },
      { id: "dom-finance", label: "B4 · Finance", path: "/app/finance" },
    ],
  },
  {
    group: "WS · Service",
    layer: "workspace",
    screens: [{ id: "sp-sales", label: "SP1 · Service Sales", path: "/app/service-sales" }],
  },
  {
    group: "WS · Настройки",
    layer: "workspace",
    screens: [
      { id: "set-profile", label: "E1 · Профиль", path: "/app/settings/profile" },
      { id: "set-team", label: "E2 · Команда", path: "/app/settings/team" },
      { id: "set-integrations", label: "E3 · Интеграции", path: "/app/settings/integrations" },
      { id: "set-billing", label: "E4 · Биллинг", path: "/app/settings/billing" },
      { id: "set-agreements", label: "E5 · E-Agreements", path: "/app/settings/agreements" },
    ],
  },
  {
    group: "App · RestoAudit",
    layer: "app",
    screens: [
      { id: "ra-dashboard", label: "RA1 · Dashboard", path: "/app/restoaudit/dashboard", exemplar: true },
      { id: "ra-audit", label: "RA2 · Аудит", path: "/app/restoaudit/audit", exemplar: true },
      { id: "ra-anomalies", label: "RA3 · Аномалии", path: "/app/restoaudit/anomalies", exemplar: true },
      { id: "ra-suppliers", label: "RA4 · Поставщики", path: "/app/restoaudit/suppliers", exemplar: true },
      { id: "ra-menu", label: "RA5 · Маржа меню", path: "/app/restoaudit/menu", exemplar: true },
      { id: "ra-settings", label: "RA6 · Настройки", path: "/app/restoaudit/settings", exemplar: true },
    ],
  },
  {
    group: "App · CalcBuilder",
    layer: "app",
    screens: [
      { id: "cb-calc", label: "Калькуляции", path: "/app/calcbuilder", exemplar: true },
      { id: "cb-cards", label: "Тех-карты", path: "/app/calcbuilder/cards", exemplar: true },
      { id: "cb-margin", label: "Маржа блюд", path: "/app/calcbuilder/margin", exemplar: true },
      { id: "cb-settings", label: "Настройки", path: "/app/calcbuilder/settings", exemplar: true },
    ],
  },
];

export const MARKETPLACE_NAV = [
  { label: "Каталог товаров", count: "8,400+", path: "/catalog" },
  { label: "Каталог услуг", count: "340+", path: "/services" },
  { label: "База компаний", count: "2,740+", path: "/companies" },
  { label: "App Market", count: "16", path: "/app-market" },
  { label: "Партнёры", count: "24", path: "/partners" },
];

export const WORKSPACE_DOMAINS = [
  {
    label: "Procurement", base: "/app/procurement", health: "warn" as const,
    sections: [
      { label: "Overview", path: "/app/procurement" },
      { label: "Заказы", path: "/app/procurement/orders" },
      { label: "Приёмка / сверки", path: "/app/procurement/recon" },
      { label: "Накладные", path: "/app/procurement/invoices" },
      { label: "Поставщики", path: "/app/procurement/suppliers" },
      { label: "Аналитика", path: "/app/procurement/analytics" },
      { label: "Настройки", path: "/app/procurement/settings" },
    ],
  },
  {
    label: "Sales", base: "/app/sales", health: "pos" as const,
    sections: [
      { label: "Overview", path: "/app/sales" },
      { label: "Каталог товаров", path: "/app/sales/catalog" },
      { label: "Прайс-листы", path: "/app/sales/prices" },
      { label: "Условия договора", path: "/app/sales/terms" },
      { label: "Запросы на подключение", path: "/app/sales/requests" },
      { label: "Мои покупатели", path: "/app/sales/buyers" },
      { label: "Входящие заказы", path: "/app/sales/orders" },
      { label: "Sales mirror", path: "/app/sales/mirror" },
    ],
  },
  { label: "Customers", base: "/app/customers", health: "pos" as const, sections: [{ label: "Overview", path: "/app/customers" }] },
  { label: "People", base: "/app/people", health: "pos" as const, sections: [{ label: "Overview", path: "/app/people" }] },
  {
    label: "Finance & Compliance", base: "/app/finance", health: "neg" as const,
    sections: [{ label: "Overview", path: "/app/finance" }],
  },
];

export const WORKSPACE_APPS = [
  {
    label: "RestoAudit.ai", base: "/app/restoaudit", accent: "ai" as const,
    sections: [
      { label: "Dashboard", path: "/app/restoaudit/dashboard" },
      { label: "Аудит закупок", path: "/app/restoaudit/audit" },
      { label: "Аномалии цен", path: "/app/restoaudit/anomalies" },
      { label: "Сравнение поставщиков", path: "/app/restoaudit/suppliers" },
      { label: "Маржа меню", path: "/app/restoaudit/menu" },
      { label: "Правила и настройки", path: "/app/restoaudit/settings" },
    ],
  },
  {
    label: "CalcBuilder", base: "/app/calcbuilder", accent: "ai" as const,
    sections: [
      { label: "Калькуляции", path: "/app/calcbuilder" },
      { label: "Тех-карты", path: "/app/calcbuilder/cards" },
      { label: "Маржа блюд", path: "/app/calcbuilder/margin" },
      { label: "Настройки", path: "/app/calcbuilder/settings" },
    ],
  },
];

// Канон режимов — единственный источник правды в `@/components/chrome/ModeContext`
// (`Mode = buyer|supplier|service|vendor|partner`, `MODES`). Здесь дубль убран намеренно.
