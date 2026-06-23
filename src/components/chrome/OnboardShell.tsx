"use client";
import Link from "next/link";
import { useState } from "react";
import { useOnboarding, type OnbCompany, type JoinRequest } from "./OnboardingContext";
import { Picker } from "@/components/ui/Picker";

export type StepKey = "profile" | "companies" | "integrations" | "suppliers" | "services" | "apps" | "confirm";
const STEP_META: Record<StepKey, { label: string; href: string }> = {
  profile: { label: "Профиль", href: "/onboarding/profile" },
  companies: { label: "Компании", href: "/onboarding/companies" },
  integrations: { label: "Интеграции", href: "/onboarding/integrations" },
  suppliers: { label: "Поставщики", href: "/onboarding/suppliers" },
  services: { label: "Услуги", href: "/onboarding/services" },
  apps: { label: "Приложения", href: "/onboarding/apps" },
  confirm: { label: "Готово", href: "/onboarding/confirm" },
};

// Интеграции и поставщики доступны любой компании (необязательные, можно пропустить).
// Роль лишь добавляет профильные шаги, ничего не убирая:
// · Провайдер услуг → услуги
// · Вендор приложений → приложения
// В режиме подключения (joinRequest) — только профиль/компании/готово.
export function computeSteps(companies: OnbCompany[], joinRequest: JoinRequest): StepKey[] {
  if (joinRequest) return ["profile", "companies", "confirm"];
  const r = new Set(companies.flatMap((c) => c.roles));
  const steps: StepKey[] = ["profile", "companies", "integrations", "suppliers"];
  if (r.has("Провайдер услуг")) steps.push("services");
  if (r.has("Вендор приложений")) steps.push("apps");
  steps.push("confirm");
  return steps;
}

// Навигация по динамическому набору шагов — для кнопок «Продолжить»/«Пропустить» на страницах.
export function useStepNav(current: StepKey) {
  const { companies, joinRequest } = useOnboarding();
  const keys = computeSteps(companies, joinRequest);
  const idx = keys.indexOf(current);
  const nextKey = idx >= 0 && idx < keys.length - 1 ? keys[idx + 1] : null;
  const prevKey = idx > 0 ? keys[idx - 1] : null;
  return {
    next: nextKey ? { key: nextKey, ...STEP_META[nextKey] } : null,
    prev: prevKey ? { key: prevKey, ...STEP_META[prevKey] } : null,
    confirmHref: STEP_META.confirm.href,
  };
}

export function OnboardShell({ step, children }: { step: StepKey; children: React.ReactNode }) {
  const { profile, companies, joinRequest } = useOnboarding();
  const joining = !!joinRequest;
  const steps = computeSteps(companies, joinRequest).map((key) => ({ key, ...STEP_META[key] }));

  const profileDone = !!(profile.firstName.trim() && profile.lastName.trim());
  const companiesDone = joining || companies.length >= 1;
  // Обязательные шаги: профиль и компании. Их незавершённость блокирует переход дальше.
  const reachable = (key: StepKey) => {
    if (key === "profile") return true;
    if (key === "companies") return profileDone;
    return profileDone && companiesDone; // integrations / suppliers / confirm
  };
  const isDone = (key: StepKey) => (key === "profile" ? profileDone : key === "companies" ? companiesDone : false);

  const idx = steps.findIndex((s) => s.key === step);
  const prev = idx > 0 ? steps[idx - 1] : null;

  return (
    <div className="min-h-screen bg-paper-2">
      <nav className="border-b border-line bg-paper">
        <div className="mx-auto flex h-[54px] max-w-[760px] items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.04em]">
            <span className="relative h-3.5 w-3.5 bg-ink"><span className="absolute right-0 top-0 h-[5px] w-[5px] bg-edge" /></span>
            NEXX
          </Link>
          <span className="mono text-[10px] uppercase tracking-[0.08em] text-ink-4">{joining ? "подключение к компании" : "регистрация компании"}</span>
        </div>
      </nav>
      <div className="mx-auto max-w-[640px] px-6 py-10">
        {/* степпер — клик доступен только для пройденных/достижимых шагов */}
        <div className="mb-7 flex items-center gap-1">
          {steps.map((s, i) => {
            const state = i === idx ? "active" : reachable(s.key) && (i < idx || isDone(s.key)) ? "done" : "todo";
            const open = reachable(s.key);
            const dot = `mono flex h-6 w-6 flex-shrink-0 items-center justify-center text-[11px] ${state === "done" ? "bg-pos text-paper" : state === "active" ? "bg-ink text-paper" : "border border-line text-ink-5"} ${open ? "hover:border-ink" : "cursor-not-allowed"}`;
            const txt = `mono hidden truncate text-[9px] uppercase tracking-[0.05em] sm:block ${state === "todo" ? "text-ink-5" : "text-ink-3"} ${open ? "hover:text-ink" : "cursor-not-allowed"}`;
            const label = state === "done" ? "✓" : open ? i + 1 : "🔒";
            return (
              <div key={s.key} className="flex flex-1 items-center gap-1">
                {open ? <Link href={s.href} title={s.label} className={dot}>{label}</Link> : <span title="завершите предыдущие шаги" className={dot}>{label}</span>}
                {open ? <Link href={s.href} className={txt}>{s.label}</Link> : <span className={txt}>{s.label}</span>}
                {i < steps.length - 1 && <span className="h-px flex-1 bg-line" />}
              </div>
            );
          })}
        </div>
        {children}
        {prev && (
          <Link href={prev.href} className="mono mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-ink-4 hover:text-ink">← Назад к шагу «{prev.label}»</Link>
        )}
      </div>
    </div>
  );
}

export function Field({ label, value, placeholder, locked, hint }: { label: string; value?: string; placeholder?: string; locked?: boolean; hint?: string }) {
  return (
    <div>
      <label className="mono flex items-center gap-1.5 text-[10px] uppercase tracking-[0.06em] text-ink-4">{label}{locked && <span className="text-ink-5">· не редактируется</span>}</label>
      <input defaultValue={value} placeholder={placeholder} readOnly={locked} className={`mt-1.5 w-full border border-line px-3 py-2.5 text-[13px] outline-none focus:border-ink ${locked ? "bg-paper-2 text-ink-4" : "bg-paper"}`} />
      {hint && <p className="mono mt-1 text-[9px] uppercase tracking-[0.04em] text-ink-5">{hint}</p>}
    </div>
  );
}

// Селект (статичный, для запроса интеграции и т.п.) — на кастомном Picker.
export function SelectField({ label, options }: { label: string; options: string[] }) {
  const [v, setV] = useState(options[0] ?? "");
  return <Picker label={label} options={options} value={v} onChange={setV} />;
}

// Единый кастомный дроп-даун — реэкспорт из ui (страна/категория/любой select).
export { Picker } from "@/components/ui/Picker";
