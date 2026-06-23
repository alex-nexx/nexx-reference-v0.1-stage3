"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

// Общее состояние онбординга — сохраняется между шагами (sessionStorage).
export type OnbUnit = { name: string; address: string };
export type OnbCompany = { id: number; name: string; roles: string[]; country: string; address: string; createUnits: boolean; units: OnbUnit[]; regNumber: string; vat: string };
export type OnbSupplier = { name: string; source: string; companies: number[]; sent: boolean };
// Подключение к уже зарегистрированной на площадке компании (вместо создания своей).
// При наличии joinRequest шаги «Интеграции» и «Поставщики» пропускаются.
export type JoinRequest = { name: string; regNumber: string; admin: string } | null;
// Услуги провайдера (роль «Провайдер услуг») — список оказываемых услуг.
export type OnbService = { name: string; cat: string };
// Приложения вендора (роль «Вендор приложений») — каждое создаёт sandbox + API-доступ.
export type OnbApp = { name: string; cat: string; sandbox: boolean; apiKey: string | null };
type Profile = { firstName: string; lastName: string; phone: string };
type State = {
  profile: Profile;
  companies: OnbCompany[];
  activeCompany: number | null;       // для интеграций по компании
  integrations: Record<number, string[]>; // companyId -> id интеграций (режим «по компании»)
  intMode: "common" | "perCompany";   // общие интеграции / по компании
  commonIntegrations: string[];        // набор для всех (режим «общие»)
  suppliers: OnbSupplier[];            // статус запроса — у каждого поставщика свой (sent)
  joinRequest: JoinRequest;            // подключение к существующей компании
  services: OnbService[];              // роль «Провайдер услуг»
  apps: OnbApp[];                      // роль «Вендор приложений»
};
type Ctx = State & {
  setProfile: (p: Partial<Profile>) => void;
  addCompany: (c: Omit<OnbCompany, "id">) => void;
  updateCompany: (id: number, c: Partial<OnbCompany>) => void;
  removeCompany: (id: number) => void;
  setActiveCompany: (id: number) => void;
  toggleIntegration: (companyId: number, intId: string) => void;
  setIntMode: (m: "common" | "perCompany") => void;
  toggleCommonIntegration: (intId: string) => void;
  addSupplier: (s: OnbSupplier) => void;
  removeSupplier: (name: string) => void;
  toggleSupplierCompany: (name: string, companyId: number) => void;
  markSuppliersSent: () => void;       // помечает отправленными поставщиков «в очереди» (у кого выбраны компании)
  setJoinRequest: (j: JoinRequest) => void;
  addService: (s: OnbService) => void;
  removeService: (name: string) => void;
  addApp: (a: { name: string; cat: string }) => void;
  removeApp: (name: string) => void;
  createAppSandbox: (name: string) => void;
  reset: () => void;
};

const INIT: State = { profile: { firstName: "", lastName: "", phone: "" }, companies: [], activeCompany: null, integrations: {}, intMode: "common", commonIntegrations: [], suppliers: [], joinRequest: null, services: [], apps: [] };
const C = createContext<Ctx | null>(null);
export const useOnboarding = () => useContext(C)!;
const KEY = "nexx_onboarding";

// Нормализуем сохранённое состояние: старые записи могли не иметь полей,
// добавленных позже (например, supplier.companies или company.roles).
// Без этого страница падает на `.includes`/`.length` от undefined.
const arr = <T,>(v: unknown, fallback: T[] = []): T[] => (Array.isArray(v) ? (v as T[]) : fallback);
function normalize(raw: unknown): State {
  const p = (raw && typeof raw === "object" ? raw : {}) as Partial<State>;
  return {
    ...INIT,
    ...p,
    companies: arr<OnbCompany>(p.companies).map((c) => ({ ...c, roles: arr<string>(c?.roles), units: arr<OnbUnit>(c?.units), createUnits: !!c?.createUnits, regNumber: typeof c?.regNumber === "string" ? c.regNumber : "", vat: typeof c?.vat === "string" ? c.vat : "" })),
    suppliers: arr<OnbSupplier>(p.suppliers).map((s) => ({ ...s, companies: arr<number>(s?.companies), sent: !!s?.sent })),
    integrations: (p.integrations && typeof p.integrations === "object" ? p.integrations : {}) as Record<number, string[]>,
    commonIntegrations: arr<string>(p.commonIntegrations),
    joinRequest: (p.joinRequest && typeof p.joinRequest === "object" ? p.joinRequest : null) as JoinRequest,
    services: arr<OnbService>(p.services),
    apps: arr<OnbApp>(p.apps).map((a) => ({ ...a, sandbox: !!a?.sandbox, apiKey: a?.apiKey ?? null })),
  };
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<State>(INIT);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") { setReady(true); return; }
    try { const raw = window.sessionStorage.getItem(KEY); if (raw) setS(normalize(JSON.parse(raw))); } catch { /* ignore */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || typeof window === "undefined") return;
    window.sessionStorage.setItem(KEY, JSON.stringify(s));
  }, [ready, s]);

  const ctx: Ctx = {
    ...s,
    setProfile: (p) => setS((x) => ({ ...x, profile: { ...x.profile, ...p } })),
    addCompany: (c) => setS((x) => { const id = (x.companies.at(-1)?.id ?? 0) + 1; return { ...x, companies: [...x.companies, { ...c, id }], activeCompany: x.activeCompany ?? id }; }),
    updateCompany: (id, c) => setS((x) => ({ ...x, companies: x.companies.map((co) => (co.id === id ? { ...co, ...c } : co)) })),
    removeCompany: (id) => setS((x) => ({ ...x, companies: x.companies.filter((co) => co.id !== id), activeCompany: x.activeCompany === id ? (x.companies.find((co) => co.id !== id)?.id ?? null) : x.activeCompany })),
    setActiveCompany: (id) => setS((x) => ({ ...x, activeCompany: id })),
    toggleIntegration: (companyId, intId) => setS((x) => { const cur = x.integrations[companyId] ?? []; const next = cur.includes(intId) ? cur.filter((i) => i !== intId) : [...cur, intId]; return { ...x, integrations: { ...x.integrations, [companyId]: next } }; }),
    setIntMode: (m) => setS((x) => ({ ...x, intMode: m })),
    toggleCommonIntegration: (intId) => setS((x) => ({ ...x, commonIntegrations: x.commonIntegrations.includes(intId) ? x.commonIntegrations.filter((i) => i !== intId) : [...x.commonIntegrations, intId] })),
    addSupplier: (sp) => setS((x) => (x.suppliers.some((y) => y.name === sp.name) ? x : { ...x, suppliers: [...x.suppliers, sp] })),
    removeSupplier: (name) => setS((x) => ({ ...x, suppliers: x.suppliers.filter((y) => y.name !== name) })),
    toggleSupplierCompany: (name, companyId) => setS((x) => ({ ...x, suppliers: x.suppliers.map((sp) => (sp.name === name ? { ...sp, companies: sp.companies.includes(companyId) ? sp.companies.filter((c) => c !== companyId) : [...sp.companies, companyId] } : sp)) })),
    markSuppliersSent: () => setS((x) => ({ ...x, suppliers: x.suppliers.map((sp) => (sp.companies.length > 0 ? { ...sp, sent: true } : sp)) })),
    setJoinRequest: (j) => setS((x) => ({ ...x, joinRequest: j })),
    addService: (sv) => setS((x) => (x.services.some((y) => y.name === sv.name) ? x : { ...x, services: [...x.services, sv] })),
    removeService: (name) => setS((x) => ({ ...x, services: x.services.filter((y) => y.name !== name) })),
    addApp: (a) => setS((x) => (x.apps.some((y) => y.name === a.name) ? x : { ...x, apps: [...x.apps, { ...a, sandbox: false, apiKey: null }] })),
    removeApp: (name) => setS((x) => ({ ...x, apps: x.apps.filter((y) => y.name !== name) })),
    createAppSandbox: (name) => setS((x) => ({ ...x, apps: x.apps.map((a) => (a.name === name ? { ...a, sandbox: true, apiKey: "nexx_sk_sandbox_" + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 8) } : a)) })),
    reset: () => { setS(INIT); try { window.sessionStorage.removeItem(KEY); } catch { /* ignore */ } },
  };
  return <C.Provider value={ctx}>{children}</C.Provider>;
}

// Новая сессия регистрации начинается с чистого листа: стираем сохранённые
// данные онбординга (sessionStorage). Монтируется на стартовой странице
// регистрации — вне OnboardingProvider, поэтому чистим хранилище напрямую.
export function ResetOnboardingData() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    try { window.sessionStorage.removeItem(KEY); } catch { /* ignore */ }
  }, []);
  return null;
}
