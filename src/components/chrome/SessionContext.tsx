"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";

// Демо-сессия: по умолчанию ГОСТЬ (не залогинен). login() входит в app,
// logout() возвращает в гостя. Персистится в sessionStorage.
// ready=false до гидратации из storage — чтобы гард не редиректил залогиненного.
//
// account — статус профиля. Все новые профили создаются НЕ подтверждёнными
// (sandbox). joinPending — компания уже на площадке, ждём подтверждения
// администратора; после approveJoin выдаётся конкретная роль и доступ.
export type Account = {
  status: "sandbox" | "active";
  joinPending: boolean;
  companyName: string | null;
  role: string | null;
  homeTourSeen: boolean;  // тур по публичным каталогам (главная) — показывается первым
  welcomeSeen: boolean;   // тур по дешборду — при первом входе в app
  checklist: Record<string, boolean>;
};
type LoginOpts = Partial<Account>;
// Дефолт — обычный подтверждённый вход (возврат пользователя): без туров и sandbox.
const ACTIVE: Account = { status: "active", joinPending: false, companyName: null, role: null, homeTourSeen: true, welcomeSeen: true, checklist: {} };

type Ctx = {
  authed: boolean;
  ready: boolean;
  account: Account;
  login: (opts?: LoginOpts) => void;
  logout: () => void;
  approveJoin: (role?: string) => void;
  seenHomeTour: () => void;
  seenWelcome: () => void;
  toggleChecklist: (id: string) => void;
};
const C = createContext<Ctx | null>(null);
export const useSession = () => useContext(C)!;
const KEY = "nexx_session_authed";
const AKEY = "nexx_session_account";

export function SessionProvider({ children }: { children: ReactNode }) {
  const [authed, setAuthed] = useState(false); // дефолт — гость
  const [account, setAccount] = useState<Account>(ACTIVE);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.sessionStorage.getItem(KEY) === "1") setAuthed(true);
      try { const raw = window.sessionStorage.getItem(AKEY); if (raw) setAccount({ ...ACTIVE, ...JSON.parse(raw) }); } catch { /* ignore */ }
    }
    setReady(true);
  }, []);

  const persistAuthed = (v: boolean) => {
    setAuthed(v);
    if (typeof window !== "undefined") {
      if (v) window.sessionStorage.setItem(KEY, "1");
      else window.sessionStorage.removeItem(KEY);
    }
  };
  const persistAccount = (a: Account) => {
    setAccount(a);
    if (typeof window !== "undefined") window.sessionStorage.setItem(AKEY, JSON.stringify(a));
  };

  const ctx: Ctx = {
    authed, ready, account,
    login: (opts) => { persistAuthed(true); persistAccount({ ...ACTIVE, ...opts }); },
    logout: () => { persistAuthed(false); if (typeof window !== "undefined") window.sessionStorage.removeItem(AKEY); setAccount(ACTIVE); },
    approveJoin: (role) => persistAccount({ ...account, joinPending: false, status: "active", role: role ?? account.role }),
    seenHomeTour: () => persistAccount({ ...account, homeTourSeen: true }),
    seenWelcome: () => persistAccount({ ...account, welcomeSeen: true }),
    toggleChecklist: (id) => persistAccount({ ...account, checklist: { ...account.checklist, [id]: !account.checklist[id] } }),
  };
  return <C.Provider value={ctx}>{children}</C.Provider>;
}

// Гард для /app/*: гостя редиректит на /auth/login, контент app не показывает.
export function AppGuard({ children }: { children: ReactNode }) {
  const { authed, ready } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (ready && !authed) router.replace("/auth/login");
  }, [ready, authed, router]);
  if (!ready || !authed) return null;
  return <>{children}</>;
}
