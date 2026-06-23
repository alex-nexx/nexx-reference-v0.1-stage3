"use client";
import { useState } from "react";
import Link from "next/link";
import { OnboardShell, useStepNav } from "@/components/chrome/OnboardShell";
import { StatusTag } from "@/components/ui";
import { ConnectModal, type ConnectConfig } from "@/components/chrome/ConnectButton";
import { SUPPLIERS } from "@/lib/horeca";
import { useOnboarding } from "@/components/chrome/OnboardingContext";

// Шаг 4 · мои поставщики. Явный выбор компаний (одной/нескольких) — поставщик
// подключается к каждой выбранной компании. Запрос отправляется одной формой.
const ini = (n: string) => n.replace(/^(SIA|AS)\s+/i, "").slice(0, 2).toUpperCase();
const cini = (n: string) => n.replace(/^(SIA|AS)\s+/i, "").slice(0, 8);
const EXCEL_DEMO = ["SIA Lietas MD", "AS Konig Distribution", "SIA Gemoss"];

export default function Page() {
  const { suppliers, addSupplier, removeSupplier, toggleSupplierCompany, companies, markSuppliersSent } = useOnboarding();
  const { next, confirmHref } = useStepNav("suppliers");
  const [tab, setTab] = useState<"catalog" | "excel" | "manual">("catalog");
  const [q, setQ] = useState("");
  const [mName, setMName] = useState("");
  const [excelDone, setExcelDone] = useState(false);
  const [reqOpen, setReqOpen] = useState(false);
  const [target, setTarget] = useState<number[] | null>(null); // компании для новых поставщиков (null = все)

  const allIds = companies.map((c) => c.id);
  const targetIds = (target ?? allIds).filter((id) => allIds.includes(id));
  const toggleTarget = (id: number) => setTarget(() => { const base = target ?? allIds; return base.includes(id) ? base.filter((x) => x !== id) : [...base, id]; });
  const cName = (id: number) => companies.find((c) => c.id === id)?.name ?? "—";

  const has = (name: string) => suppliers.some((m) => m.name === name);
  const add = (name: string, source: string) => { if (name.trim() && !has(name)) addSupplier({ name: name.trim(), source, companies: targetIds.length ? targetIds : allIds, sent: false }); };
  const ql = q.trim().toLowerCase();
  const results = SUPPLIERS.filter((s) => !ql || s.name.toLowerCase().includes(ql) || (s.regNumber ?? "").includes(ql)).slice(0, 8);
  // Статус у каждого поставщика свой. Отправляем только «в очереди» (не sent, с выбранными компаниями).
  const sentCount = suppliers.filter((s) => s.sent).length;
  const pending = suppliers.filter((s) => !s.sent && s.companies.length > 0);
  const pendingCount = pending.reduce((n, s) => n + s.companies.length, 0);

  const cfg: ConnectConfig = {
    title: `Запрос на подключение`,
    subtitle: `${pending.length} поставщиков · ${pendingCount} запросов (поставщик × компания)`,
    fields: [
      { type: "multi", label: "Группы товаров", options: ["Мясо", "Рыба", "Бакалея", "Напитки", "Овощи"] },
      { type: "select", label: "Планируемый оборот / мес", options: ["до €1,000", "€1,000–5,000", "€5,000+"] },
      { type: "text", label: "Комментарий", placeholder: "необязательно" },
    ],
  };

  return (
    <OnboardShell step="suppliers">
      <h1 className="text-[22px] font-medium tracking-[-0.02em]">Мои поставщики</h1>
      <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">шаг 4 · поставщики подключаются к вашим компаниям · запрос отправите одной формой</div>

      <ConnectModal open={reqOpen} onClose={() => setReqOpen(false)} config={cfg} onSent={() => markSuppliersSent()} />

      {/* к каким компаниям подключать новых поставщиков */}
      {companies.length > 1 && (
        <div className="mb-3 border border-line bg-paper-2 p-3">
          <div className="mono mb-2 text-[10px] uppercase tracking-[0.06em] text-ink-4">новый поставщик подключается к компаниям:</div>
          <div className="flex flex-wrap gap-1.5">
            {companies.map((c) => {
              const on = targetIds.includes(c.id);
              return <button key={c.id} onClick={() => toggleTarget(c.id)} className={`mono border px-2.5 py-1.5 text-[11px] ${on ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>{on ? "✓ " : ""}{c.name}</button>;
            })}
          </div>
        </div>
      )}

      {/* добавленные поставщики · с компаниями (редактируемо) */}
      {suppliers.length > 0 && (
        <div className="mb-4 border border-line bg-paper">
          <div className="mono flex items-center justify-between border-b border-line bg-paper-2 px-4 py-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4"><span>добавлено · {suppliers.length}</span><span>отправлено {sentCount} / {suppliers.length}</span></div>
          {suppliers.map((m) => (
            <div key={m.name} className="border-b border-line px-4 py-2.5 last:border-b-0">
              <div className="flex items-center gap-3">
                <span className="mono flex h-8 w-8 flex-shrink-0 items-center justify-center bg-pos-soft text-[11px] font-semibold text-pos">{ini(m.name)}</span>
                <div className="min-w-0 flex-1"><div className="truncate text-[12.5px] font-semibold">{m.name}</div><div className="mono text-[9px] uppercase tracking-[0.04em] text-ink-4">{m.source}</div></div>
                {m.sent ? <StatusTag tone="pos">отправлен</StatusTag> : <StatusTag tone="ink">в очереди</StatusTag>}
                <button onClick={() => removeSupplier(m.name)} className="mono text-[12px] text-ink-4 hover:text-neg">✕</button>
              </div>
              {/* к каким компаниям подключается — редактируемые чипы */}
              <div className="mono mt-2 flex flex-wrap items-center gap-1.5 pl-11 text-[9px] uppercase tracking-[0.04em] text-ink-4">
                подключить к:
                {companies.map((c) => {
                  const on = m.companies.includes(c.id);
                  return <button key={c.id} onClick={() => toggleSupplierCompany(m.name, c.id)} className={`border px-2 py-0.5 text-[9px] ${on ? "border-pos bg-pos-soft text-pos" : "border-line text-ink-5 hover:border-ink"}`}>{on ? "✓ " : "+ "}{cini(c.name)}</button>;
                })}
                {m.companies.length === 0 && <span className="text-warn">выберите хотя бы одну компанию</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mb-3 flex gap-1">
        {([["catalog", "Поиск по каталогу"], ["excel", "Импорт Excel"], ["manual", "Вручную"]] as [typeof tab, string][]).map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={`mono border px-3 py-1.5 text-[11px] uppercase tracking-[0.05em] ${tab === id ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>{label}</button>
        ))}
      </div>

      <div className="border border-line bg-paper p-4">
        {tab === "catalog" && (
          <>
            <div className="mb-2 flex items-center gap-2 border border-line bg-paper-2 px-3 py-2">
              <span className="text-ink-4">⌕</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Название или рег. номер…" className="min-w-0 flex-1 bg-transparent text-[13px] outline-none" />
            </div>
            <p className="mono mb-3 text-[9px] uppercase tracking-[0.04em] text-ink-4">поиск по каталогу площадки · Lursoft · подключённым сервисам</p>
            <div className="border border-line">
              {results.map((s) => (
                <div key={s.slug} className="flex items-center gap-3 border-b border-line px-3 py-2.5 last:border-b-0">
                  <span className="mono flex h-8 w-8 flex-shrink-0 items-center justify-center bg-paper-2 text-[11px] font-semibold">{ini(s.name)}</span>
                  <div className="min-w-0 flex-1"><div className="truncate text-[12.5px] font-semibold">{s.name}</div><div className="mono text-[9px] uppercase tracking-[0.04em] text-ink-4">{s.legalCity ?? "—"}{s.verified ? " · verified" : ""}</div></div>
                  {has(s.name) ? <span className="mono text-[10px] uppercase tracking-[0.04em] text-pos">✓ добавлен</span> : <button onClick={() => add(s.name, "каталог площадки")} className="mono border border-line px-2.5 py-1 text-[10px] uppercase tracking-[0.04em] hover:border-ink hover:bg-ink hover:text-paper">+ добавить</button>}
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "excel" && (
          <div className="text-center">
            {!excelDone ? (
              <>
                <div className="mono border border-dashed border-line bg-paper-2 px-6 py-10 text-[11px] uppercase tracking-[0.05em] text-ink-4">перетащите .xlsx или выберите файл · колонки: название, рег.номер, e-mail</div>
                <button onClick={() => setExcelDone(true)} className="btn-fx mt-3 bg-ink px-5 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Загрузить .xlsx (демо)</button>
              </>
            ) : (
              <div className="text-left">
                <div className="mono mb-3 text-[10px] uppercase tracking-[0.04em] text-pos">✓ распознано {EXCEL_DEMO.length} поставщика из файла</div>
                <div className="border border-line">
                  {EXCEL_DEMO.map((n) => (
                    <div key={n} className="flex items-center gap-3 border-b border-line px-3 py-2.5 last:border-b-0">
                      <span className="mono flex h-8 w-8 items-center justify-center bg-paper-2 text-[11px] font-semibold">{ini(n)}</span>
                      <span className="flex-1 text-[12.5px] font-semibold">{n}</span>
                      {has(n) ? <span className="mono text-[10px] uppercase text-pos">✓</span> : <button onClick={() => add(n, "импорт Excel")} className="mono border border-line px-2.5 py-1 text-[10px] uppercase tracking-[0.04em] hover:border-ink">+ добавить</button>}
                    </div>
                  ))}
                </div>
                <button onClick={() => EXCEL_DEMO.forEach((n) => add(n, "импорт Excel"))} className="btn-fx mt-3 w-full bg-pos py-2.5 text-[12.5px] font-semibold text-paper hover:opacity-90">Добавить всех из файла</button>
              </div>
            )}
          </div>
        )}

        {tab === "manual" && (
          <div className="space-y-3">
            <div><label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">Название поставщика *</label><input value={mName} onChange={(e) => setMName(e.target.value)} placeholder="SIA …" className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">Рег. номер</label><input placeholder="опционально" className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" /></div>
              <div><label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">E-mail для запроса</label><input placeholder="orders@…" className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" /></div>
            </div>
            <button onClick={() => { add(mName, "вручную"); setMName(""); }} disabled={!mName.trim()} className={`btn-fx w-full py-2.5 text-[12.5px] font-medium ${mName.trim() ? "bg-pos text-paper hover:opacity-90" : "border border-line text-ink-5"}`}>+ Добавить поставщика</button>
          </div>
        )}
      </div>

      <div className="mono mt-3 border-l-2 border-edge pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">на «Отправить» каждому поставщику уходит запрос на подключение по каждой выбранной компании · ответ — в E-Agreements</div>

      <div className="mt-6 flex gap-2">
        <Link href={confirmHref} className="btn-fx flex items-center justify-center border border-line px-4 py-2.5 text-[12.5px] font-medium text-ink-4 hover:border-ink hover:text-ink">Пропустить →</Link>
        {pendingCount > 0 ? (
          <button onClick={() => setReqOpen(true)} className="btn-fx flex flex-1 items-center justify-center bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Отправить запросы ({pendingCount}) →</button>
        ) : (
          <Link href={next?.href ?? confirmHref} className={`btn-fx flex flex-1 items-center justify-center px-4 py-2.5 text-[12.5px] font-semibold text-paper ${sentCount > 0 ? "bg-pos hover:opacity-90" : "bg-ink hover:bg-edge"}`}>{sentCount > 0 ? "✓ " : ""}{next && next.key !== "confirm" ? `Далее → ${next.label.toLowerCase()}` : "Завершить →"}</Link>
        )}
      </div>
      <p className="mono mt-2 text-center text-[9px] uppercase tracking-[0.04em] text-ink-5">поставщики необязательны · можно добавить после запуска</p>
    </OnboardShell>
  );
}
