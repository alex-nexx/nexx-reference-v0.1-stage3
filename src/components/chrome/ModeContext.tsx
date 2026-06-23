"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Mode = "buyer" | "supplier" | "service" | "vendor" | "partner";
export const MODES: { id: Mode; label: string; short: string; dot: string }[] = [
  { id: "buyer", label: "Покупатель", short: "Пок", dot: "bg-edge" },
  { id: "supplier", label: "Поставщик", short: "Пос", dot: "bg-pos" },
  { id: "service", label: "Провайдер услуг", short: "Усл", dot: "bg-svc" },
  { id: "vendor", label: "App-вендор", short: "Вен", dot: "bg-vendor" },
  { id: "partner", label: "Партнёр", short: "Пар", dot: "bg-partner" },
];
export const MODE_BY_ID: Record<Mode, (typeof MODES)[number]> = Object.fromEntries(
  MODES.map((m) => [m.id, m])
) as Record<Mode, (typeof MODES)[number]>;

export type Company = {
  id: string;
  name: string;
  kind: string;
  initials: string;
  modes: Mode[]; // roles this company can operate in
  defaultMode: Mode; // primary role
};
export const COMPANIES: Company[] = [
  { id: "sunset", name: "Sunset Beach Cafe", kind: "ресторан · HoReCa", initials: "SB", modes: ["buyer", "supplier"], defaultMode: "buyer" },
  { id: "minibikini", name: "Mini Bikini Supply", kind: "фабрика-кухня", initials: "MB", modes: ["supplier"], defaultMode: "supplier" },
  { id: "iths", name: "ITHS", kind: "интегратор · Baltics", initials: "IT", modes: ["service", "vendor"], defaultMode: "service" },
  { id: "nexx", name: "NEXX Ecosystem", kind: "платформа", initials: "NX", modes: ["service", "vendor"], defaultMode: "vendor" },
];

const KEY_MODES = "nexx_company_modes"; // { [companyId]: Mode } — persists forever
const KEY_CO = "nexx_active_company";

const seedModes = (): Record<string, Mode> =>
  Object.fromEntries(COMPANIES.map((c) => [c.id, c.defaultMode]));

type Ctx = {
  mode: Mode; // active company's mode (derived)
  setMode: (m: Mode) => void; // sets the active company's mode
  company: Company;
  companies: Company[];
  setCompany: (id: string) => void;
  companyMode: (id: string) => Mode;
  setCompanyMode: (id: string, m: Mode) => void;
};
const C = createContext<Ctx | null>(null);
export const useMode = () => useContext(C)!;

export function ModeProvider({ children }: { children: ReactNode }) {
  // deterministic seed for SSR; real values hydrate from localStorage on mount
  const [modes, setModes] = useState<Record<string, Mode>>(seedModes);
  const [coId, setCoId] = useState<string>(COMPANIES[0].id);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(KEY_MODES);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, Mode>;
        setModes((m) => ({ ...m, ...parsed }));
      }
    } catch {
      /* ignore malformed storage */
    }
    const c = window.localStorage.getItem(KEY_CO);
    if (c && COMPANIES.some((x) => x.id === c)) setCoId(c);
  }, []);

  const persistModes = (next: Record<string, Mode>) => {
    setModes(next);
    if (typeof window !== "undefined") window.localStorage.setItem(KEY_MODES, JSON.stringify(next));
  };
  const companyMode = (id: string): Mode => {
    const co = COMPANIES.find((c) => c.id === id);
    return modes[id] ?? co?.defaultMode ?? "buyer";
  };
  const setCompanyMode = (id: string, m: Mode) => {
    const co = COMPANIES.find((c) => c.id === id);
    if (co && !co.modes.includes(m)) return; // ignore roles the company can't hold
    persistModes({ ...modes, [id]: m });
  };

  const setCompany = (id: string) => {
    setCoId(id);
    if (typeof window !== "undefined") window.localStorage.setItem(KEY_CO, id);
  };

  const company = COMPANIES.find((c) => c.id === coId) ?? COMPANIES[0];
  const mode = companyMode(coId);
  const setMode = (m: Mode) => setCompanyMode(coId, m);

  return (
    <C.Provider value={{ mode, setMode, company, companies: COMPANIES, setCompany, companyMode, setCompanyMode }}>
      {children}
    </C.Provider>
  );
}
