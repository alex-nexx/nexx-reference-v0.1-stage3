"use client";
import { useState } from "react";
import Link from "next/link";
import { OnboardShell, SelectField, useStepNav } from "@/components/chrome/OnboardShell";
import { useOnboarding } from "@/components/chrome/OnboardingContext";

// Шаг 3 · интеграции. Режим: «общие для всех» (один набор) или «по компании»
// (для каждой свой). Каталог сгруппирован по типу системы. Настройка — после онбординга.
type Sys = { id: string; name: string; type: string };
const CATALOG: Sys[] = [
  { id: "syrve", name: "Syrve", type: "POS" }, { id: "compucash", name: "CompuCash", type: "POS" }, { id: "rkeeper", name: "R-Keeper", type: "POS" },
  { id: "1c", name: "1С", type: "Бухгалтерия" }, { id: "jumis", name: "Jumis", type: "Бухгалтерия" },
  { id: "horizon", name: "Horizon", type: "ERP" }, { id: "navision", name: "MS Navision", type: "ERP" },
  { id: "edisoft", name: "Edisoft", type: "EDI" }, { id: "telema", name: "Telema", type: "EDI" },
];
const TYPES = ["POS", "ERP", "Бухгалтерия", "EDI", "Другое"];

export default function Page() {
  const { companies, activeCompany, setActiveCompany, integrations, toggleIntegration, intMode, setIntMode, commonIntegrations, toggleCommonIntegration } = useOnboarding();
  const { next, confirmHref } = useStepNav("integrations");
  const [q, setQ] = useState("");
  const [reqOpen, setReqOpen] = useState(false);
  const [reqSent, setReqSent] = useState(false);

  const cid = activeCompany ?? companies[0]?.id ?? null;
  const perCompany = intMode === "perCompany";
  const sel = perCompany ? (cid != null ? integrations[cid] ?? [] : []) : commonIntegrations;
  const onToggle = (id: string) => { if (perCompany) { if (cid != null) toggleIntegration(cid, id); } else toggleCommonIntegration(id); };
  const ql = q.trim().toLowerCase();
  const list = CATALOG.filter((s) => !ql || s.name.toLowerCase().includes(ql) || s.type.toLowerCase().includes(ql));

  return (
    <OnboardShell step="integrations">
      <h1 className="text-[22px] font-medium tracking-[-0.02em]">Интеграции</h1>
      <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">шаг 3 · ERP / POS / учёт · настройка после онбординга</div>

      {companies.length === 0 ? (
        <div className="mono border border-dashed border-line bg-paper-2 px-6 py-10 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">сначала добавьте компанию на шаге «Компании»</div>
      ) : (
        <>
          {/* режим: общие / по компании */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">режим:</span>
            {([["common", "Общие для всех"], ["perCompany", "По компании"]] as ["common" | "perCompany", string][]).map(([m, label]) => (
              <button key={m} onClick={() => setIntMode(m)} className={`mono border px-3 py-1.5 text-[11px] uppercase tracking-[0.05em] ${intMode === m ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>{label}</button>
            ))}
          </div>

          {!perCompany ? (
            <div className="mono mb-3 border-l-2 border-edge pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">один набор интеграций применяется ко всем {companies.length} компаниям</div>
          ) : (
            <div className="mb-3">
              <div className="mono mb-1.5 text-[10px] uppercase tracking-[0.06em] text-ink-4">компания · интеграции для каждой свои</div>
              <div className="flex flex-wrap gap-1.5">
                {companies.map((c) => {
                  const on = c.id === cid;
                  const n = (integrations[c.id] ?? []).length;
                  return (
                    <button key={c.id} onClick={() => setActiveCompany(c.id)} className={`mono flex items-center gap-1.5 border px-2.5 py-1.5 text-[11px] ${on ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>
                      {c.name}{n > 0 && <span className={`mono border px-[5px] py-px text-[9px] ${on ? "border-paper/40" : "border-line bg-paper-2 text-ink-5"}`}>{n}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mb-3 flex items-center gap-2 border border-line bg-paper-2 px-3 py-2.5">
            <span className="text-ink-4">⌕</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск по каталогу интеграций…" className="min-w-0 flex-1 bg-transparent text-[13px] outline-none" />
            {q && <button onClick={() => setQ("")} className="mono text-[11px] text-ink-4 hover:text-ink">✕</button>}
          </div>

          {list.length ? (
            <div className="space-y-3">
              {[...new Set(list.map((s) => s.type))].map((type) => (
                <div key={type} className="border border-line bg-paper">
                  <div className="mono border-b border-line bg-paper-2 px-4 py-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{type}</div>
                  {list.filter((s) => s.type === type).map((s) => {
                    const on = sel.includes(s.id);
                    return (
                      <button key={s.id} onClick={() => onToggle(s.id)} className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left last:border-b-0 hover:bg-paper-2">
                        <span className={`flex h-4 w-4 flex-shrink-0 items-center justify-center border text-[10px] ${on ? "border-ink bg-ink text-paper" : "border-ink-3"}`}>{on ? "✓" : ""}</span>
                        <span className="mono flex h-9 w-9 flex-shrink-0 items-center justify-center bg-paper-2 text-[11px] font-semibold">{s.name.slice(0, 2)}</span>
                        <span className="flex-1 text-[13px] font-semibold">{s.name}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ) : (
            <div className="mono border border-line bg-paper px-4 py-8 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">в каталоге не найдено «{q}»</div>
          )}

          <div className="mt-3 border border-line bg-paper-2 p-4">
            {!reqOpen && !reqSent && <button onClick={() => setReqOpen(true)} className="mono text-[11px] uppercase tracking-[0.04em] text-edge hover:underline">Система не найдена? Добавить новую →</button>}
            {reqOpen && !reqSent && (
              <div className="space-y-3">
                <div className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">запрос на добавление интеграции</div>
                <input placeholder="Название системы" className="w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" />
                <SelectField label="Тип системы" options={TYPES} />
                <div className="flex gap-2">
                  <button onClick={() => setReqOpen(false)} className="btn-fx flex-1 border border-line py-2.5 text-[12.5px] font-medium hover:border-ink">Отмена</button>
                  <button onClick={() => { setReqOpen(false); setReqSent(true); }} className="btn-fx flex-1 bg-ink py-2.5 text-[12.5px] font-semibold text-paper hover:bg-edge">Отправить запрос</button>
                </div>
              </div>
            )}
            {reqSent && <div className="mono text-[10px] uppercase tracking-[0.04em] text-pos">✓ запрос на интеграцию отправлен · добавим в каталог после проверки</div>}
          </div>
        </>
      )}

      <div className="mt-6 flex gap-2">
        <Link href={confirmHref} className="btn-fx flex items-center justify-center border border-line px-4 py-2.5 text-[12.5px] font-medium text-ink-4 hover:border-ink hover:text-ink">Пропустить →</Link>
        <Link href={next?.href ?? confirmHref} className="btn-fx flex flex-1 items-center justify-center bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Продолжить → {next?.label.toLowerCase() ?? "готово"}</Link>
      </div>
      <p className="mono mt-2 text-center text-[9px] uppercase tracking-[0.04em] text-ink-5">интеграции необязательны · можно настроить после запуска</p>
    </OnboardShell>
  );
}
