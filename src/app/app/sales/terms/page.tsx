"use client";
import { useState } from "react";
import Link from "next/link";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
import { Picker } from "@/components/ui/Picker";

// Сторона ПОСТАВЩИКА · условия договора (e-agreement). Гибкая модель:
// БАЗА (стандарт для всех) + ВЕРСИИ по группам клиентов, которые переопределяют
// только отличающиеся поля и указывают свой прайс-лист. Версия наследует базу.
const PAYMENTS = ["Предоплата 100%", "Предоплата 50%", "По факту поставки", "Отсрочка 7 дней", "Отсрочка 14 дней", "Отсрочка 30 дней"];
const PRICELISTS = ["Базовый", "Базовый +5%", "Базовый +10%", "Персональный −5%", "Персональный −10%"];
type OvKey = "delivery" | "minOrder" | "payment" | "priceList";
type Base = { delivery: string; minOrder: string; volume: string; payment: string; priceList: string; tiers: { from: string; pct: string }[] };
type Variant = { id: number; group: string; ov: Partial<Record<OvKey, string>> };

const inp = "w-full border border-line bg-paper px-3 py-2 text-[12.5px] outline-none focus:border-ink";
const lbl = "mono text-[10px] uppercase tracking-[0.06em] text-ink-4";

export default function Page() {
  const [base, setBase] = useState<Base>({
    delivery: "2 рабочих дня", minOrder: "150", volume: "5 000", payment: "Отсрочка 14 дней", priceList: "Базовый",
    tiers: [{ from: "3000", pct: "3" }, { from: "5000", pct: "5" }, { from: "10000", pct: "8" }],
  });
  const [variants, setVariants] = useState<Variant[]>([
    { id: 1, group: "Сети / крупные клиенты", ov: { payment: "Отсрочка 30 дней", priceList: "Персональный −5%", minOrder: "500" } },
    { id: 2, group: "Новые / мелкие клиенты", ov: { payment: "Предоплата 50%", priceList: "Базовый +5%" } },
  ]);
  const [saved, setSaved] = useState(false);
  const dirty = () => setSaved(false);

  const setB = (k: keyof Base, v: string) => { setBase((b) => ({ ...b, [k]: v })); dirty(); };
  const setTier = (i: number, k: "from" | "pct", v: string) => { setBase((b) => ({ ...b, tiers: b.tiers.map((t, j) => (j === i ? { ...t, [k]: v } : t)) })); dirty(); };
  const addTier = () => { setBase((b) => ({ ...b, tiers: [...b.tiers, { from: "", pct: "" }] })); dirty(); };
  const rmTier = (i: number) => { setBase((b) => ({ ...b, tiers: b.tiers.filter((_, j) => j !== i) })); dirty(); };

  const setVar = (id: number, patch: Partial<Variant>) => { setVariants((vs) => vs.map((v) => (v.id === id ? { ...v, ...patch } : v))); dirty(); };
  const setOv = (id: number, key: OvKey, val: string | undefined) => setVariants((vs) => vs.map((v) => {
    if (v.id !== id) return v;
    const ov = { ...v.ov };
    if (val === undefined) delete ov[key]; else ov[key] = val;
    return { ...v, ov };
  }));
  const addVar = () => { setVariants((vs) => [...vs, { id: (vs.at(-1)?.id ?? 0) + 1, group: "Новая группа", ov: {} }]); dirty(); };
  const rmVar = (id: number) => { setVariants((vs) => vs.filter((v) => v.id !== id)); dirty(); };

  // строка переопределения поля в версии
  const Ov = ({ id, k, label, baseVal, kind, options }: { id: number; k: OvKey; label: string; baseVal: string; kind: "text" | "select"; options?: string[] }) => {
    const v = variants.find((x) => x.id === id)!;
    const on = v.ov[k] !== undefined;
    return (
      <div className="flex items-center gap-2 border-b border-line py-2 last:border-b-0">
        <span className={`${lbl} w-[120px] flex-shrink-0`}>{label}</span>
        {!on ? (
          <>
            <span className="mono flex-1 text-[11px] text-ink-4">как в базе · <span className="text-ink-3">{baseVal}</span></span>
            <button onClick={() => { setOv(id, k, baseVal); dirty(); }} className="mono text-[10px] uppercase tracking-[0.04em] text-edge hover:underline">переопределить</button>
          </>
        ) : (
          <>
            {kind === "select"
              ? <Picker compact options={options!} value={v.ov[k] ?? ""} onChange={(val) => { setOv(id, k, val); dirty(); }} className="flex-1" />
              : <input value={v.ov[k]} onChange={(e) => { setOv(id, k, e.target.value); dirty(); }} className={`mono flex-1 ${inp}`} />}
            <button onClick={() => { setOv(id, k, undefined); dirty(); }} className="mono whitespace-nowrap text-[10px] uppercase tracking-[0.04em] text-ink-4 hover:text-ink">← как в базе</button>
          </>
        )}
      </div>
    );
  };

  return (
    <>
      <HintBar ctx="Sales · Условия договора" url="app.nexx.business/sales/terms" right="supplier mode" />
      <div className="mx-auto max-w-[820px] px-6 py-6">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Условия договора (e-agreement)</h1>
        <div className="mono mb-4 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">база (стандарт для всех) + версии по группам клиентов · версия меняет только нужные поля и свой прайс-лист</div>
        <div className="mono mb-5 border-l-2 border-ai pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">при подтверждении связи покупателю уходит e-agreement: база + переопределения его группы · <Link href="/app/sales/requests" className="text-edge hover:underline">запросы →</Link> · будущее — <span className="text-ai">smart-contract</span></div>

        {/* БАЗА */}
        <div className="mb-5 border border-line bg-paper">
          <div className="mono border-b border-line bg-paper-2 px-4 py-2 text-[10px] uppercase tracking-[0.08em] text-ink-4">базовые условия · стандарт для всех</div>
          <div className="space-y-4 p-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div><label className={lbl}>Срок поставки</label><input value={base.delivery} onChange={(e) => setB("delivery", e.target.value)} className={`mt-1.5 ${inp}`} /></div>
              <div><label className={lbl}>Минимальный заказ, €</label><input value={base.minOrder} onChange={(e) => setB("minOrder", e.target.value)} className={`mono mt-1.5 ${inp}`} /></div>
              <div><label className={lbl}>Целевой объём / мес, €</label><input value={base.volume} onChange={(e) => setB("volume", e.target.value)} className={`mono mt-1.5 ${inp}`} /></div>
              <div><label className={lbl}>Условия оплаты</label><Picker options={PAYMENTS} value={base.payment} onChange={(v) => setB("payment", v)} className="mt-1.5" /></div>
            </div>
            <div><label className={lbl}>Прайс-лист по умолчанию</label><Picker options={PRICELISTS} value={base.priceList} onChange={(v) => setB("priceList", v)} className="mt-1.5" /></div>
            <div className="border border-line bg-paper-2 p-3">
              <div className="mono mb-2 text-[9.5px] uppercase tracking-[0.06em] text-ink-4">динамическая скидка · от объёма / мес</div>
              <div className="space-y-2">
                {base.tiers.map((t, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="mono text-[11px] text-ink-4">от €</span>
                    <input value={t.from} onChange={(e) => setTier(i, "from", e.target.value)} className="mono w-[110px] border border-line bg-paper px-2 py-1.5 text-[12.5px] outline-none focus:border-ink" />
                    <span className="mono text-[11px] text-ink-4">→</span>
                    <input value={t.pct} onChange={(e) => setTier(i, "pct", e.target.value)} className="mono w-[60px] border border-line bg-paper px-2 py-1.5 text-[12.5px] outline-none focus:border-ink" />
                    <span className="mono text-[11px] text-ink-4">%</span>
                    {base.tiers.length > 1 && <button onClick={() => rmTier(i)} className="mono px-2 text-[12px] text-ink-4 hover:text-neg">✕</button>}
                  </div>
                ))}
              </div>
              <button onClick={addTier} className="mono mt-2 text-[11px] uppercase tracking-[0.04em] text-edge hover:underline">+ порог</button>
            </div>
          </div>
        </div>

        {/* ВЕРСИИ ПО ГРУППАМ */}
        <div className="mono mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-ink-4"><span>версии по группам клиентов · {variants.length}</span><button onClick={addVar} className="text-edge hover:underline">+ группа</button></div>
        <div className="space-y-3">
          {variants.map((v) => {
            const changed = Object.keys(v.ov).length;
            return (
              <div key={v.id} className="border border-line bg-paper">
                <div className="flex items-center gap-2 border-b border-line bg-paper-2 px-4 py-2.5">
                  <input value={v.group} onChange={(e) => setVar(v.id, { group: e.target.value })} className="flex-1 border-none bg-transparent text-[13px] font-semibold outline-none" />
                  <StatusTag tone={changed ? "edge" : "ink"}>{changed ? `${changed} переопределено` : "= база"}</StatusTag>
                  <button onClick={() => rmVar(v.id)} className="mono text-[12px] text-ink-4 hover:text-neg">✕</button>
                </div>
                <div className="px-4">
                  <Ov id={v.id} k="priceList" label="Прайс-лист" baseVal={base.priceList} kind="select" options={PRICELISTS} />
                  <Ov id={v.id} k="payment" label="Условия оплаты" baseVal={base.payment} kind="select" options={PAYMENTS} />
                  <Ov id={v.id} k="minOrder" label="Мин. заказ, €" baseVal={base.minOrder} kind="text" />
                  <Ov id={v.id} k="delivery" label="Срок поставки" baseVal={base.delivery} kind="text" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button onClick={() => setSaved(true)} className="btn-fx bg-ink px-5 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Сохранить условия</button>
          {saved && <span className="mono text-[10px] uppercase tracking-[0.04em] text-pos">✓ сохранено · применяется к новым подключениям</span>}
          <Link href="/app/settings/agreements" className="mono ml-auto text-[11px] uppercase tracking-[0.04em] text-edge hover:underline">активные договоры →</Link>
        </div>
        <p className="mono mt-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">версия наследует базу · переопределяются только отмеченные поля · у каждой версии свой прайс-лист · индивидуальные условия под конкретного клиента — на пилоте</p>
      </div>
    </>
  );
}
