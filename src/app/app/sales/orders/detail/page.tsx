"use client";
import { useState } from "react";
import Link from "next/link";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";

// Order detail с ДВУМЯ слоями статуса (Tech Spec §15.3 — go/no-go блокер):
//  1) operational (NEXX Proxy): created→confirmed→shipped→delivered→accepted
//  2) bookkeeping (NEXX Engine): официальные документы (накладная/счёт/акт), статус готов/в обработке/ошибка
const STEPS = [
  { id: "created", label: "Создан" },
  { id: "confirmed", label: "Подтверждён" },
  { id: "shipped", label: "Отгружен" },
  { id: "delivered", label: "Доставлен" },
  { id: "accepted", label: "Принят" },
] as const;

const LINES: [string, string, string, string][] = [
  ["Говядина филе охлаждённое", "5 кг", "€ 18.40", "€ 92.00"],
  ["Курица филе охлаждённое", "8 кг", "€ 7.18", "€ 57.44"],
  ["Индейка филе", "4 кг", "€ 12.30", "€ 49.20"],
];

type DocState = "pending" | "processing" | "ready" | "error";
const DOC_TAG: Record<DocState, { tone: "ink" | "warn" | "pos" | "neg"; label: string }> = {
  pending: { tone: "ink", label: "ожидается" }, processing: { tone: "warn", label: "в обработке" }, ready: { tone: "pos", label: "готов" }, error: { tone: "neg", label: "ошибка" },
};

export default function Page() {
  const [step, setStep] = useState(2); // shipped — показателен: накладная готова, счёт в обработке
  const cur = STEPS[step].id;
  const reached = (id: (typeof STEPS)[number]["id"]) => STEPS.findIndex((s) => s.id === id) <= step;

  // статусы документов выводятся из operational-стадии (формируются Engine на событиях)
  const deliveryNote: DocState = reached("shipped") ? "ready" : "pending";
  const invoice: DocState = reached("delivered") ? "ready" : reached("shipped") ? "processing" : "pending";
  const act: DocState = reached("accepted") ? "ready" : "pending";
  const docs: [string, string, DocState, string][] = [
    ["Расходная накладная", "формируется при отгрузке", deliveryNote, deliveryNote === "ready" ? "DN-2026-0184" : "—"],
    ["Счёт-фактура", "формируется при отгрузке/доставке", invoice, invoice === "ready" ? "INV-2026-0184" : "—"],
    ["Акт приёмки", "формируется при приёмке покупателем", act, act === "ready" ? "ACT-2026-0184" : "—"],
  ];

  return (
    <>
      <HintBar ctx="Sales · Заказ SO-0181" url="app.nexx.business/sales/orders/SO-0181" right="operational + bookkeeping" />
      <div className="px-6 py-6">
        <Link href="/app/sales/orders" className="mono mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-ink-4 hover:text-ink">← к заказам</Link>

        {/* демо-переключатель operational-стадии */}
        <div className="mono mb-5 flex flex-wrap items-center gap-2 border-b border-line pb-3 text-[10px] uppercase tracking-[0.06em] text-ink-4">
          предпросмотр стадии:
          {STEPS.map((s, i) => (
            <button key={s.id} onClick={() => setStep(i)} className={`btn-fx border px-2 py-[2px] ${i === step ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>{s.label}</button>
          ))}
        </div>

        <div className="mb-5 flex items-end justify-between">
          <div>
            <h1 className="text-[22px] font-medium tracking-[-0.02em]">Заказ SO-0181</h1>
            <div className="mono mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">покупатель Gobi Restaurant · 8 поз. · создан вчера · 11:10</div>
          </div>
          <div className="mono text-right"><div className="text-[10px] uppercase tracking-[0.06em] text-ink-4">сумма с НДС</div><div className="text-[20px] font-semibold">€ 1,020.00</div></div>
        </div>

        <div className="grid grid-cols-[1fr_360px] gap-6">
          {/* LEFT */}
          <div className="space-y-5">
            {/* Layer 1 — operational (Proxy) */}
            <div className="border border-line bg-paper">
              <div className="mono flex items-center justify-between border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4"><span>статус заказа · operational</span><span className="text-ink-5">NEXX Proxy</span></div>
              <div className="flex items-center gap-1 px-4 py-5">
                {STEPS.map((s, i) => (
                  <div key={s.id} className="flex flex-1 items-center gap-1 last:flex-none">
                    <div className="flex flex-col items-center gap-1.5">
                      <span className={`flex h-7 w-7 items-center justify-center text-[11px] ${i < step ? "bg-pos text-paper" : i === step ? "bg-ink text-paper" : "border border-line text-ink-4"}`}>{i < step ? "✓" : i + 1}</span>
                      <span className={`mono text-[8.5px] uppercase tracking-[0.04em] ${i <= step ? "text-ink" : "text-ink-4"}`}>{s.label}</span>
                    </div>
                    {i < STEPS.length - 1 && <span className={`mb-4 h-px flex-1 ${i < step ? "bg-pos" : "bg-line"}`} />}
                  </div>
                ))}
              </div>
              <div className="mono border-t border-line px-4 py-2 text-[10px] uppercase tracking-[0.04em] text-ink-4">текущий: <span className="text-ink">{STEPS[step].label}</span> · оперативный статус в Proxy, не бухгалтерия</div>
            </div>

            {/* lines */}
            <div className="border border-line bg-paper">
              <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">позиции заказа</div>
              <div className="mono grid grid-cols-[1fr_70px_90px_90px] gap-2 border-b border-line px-4 py-2 text-[9px] uppercase tracking-[0.06em] text-ink-4"><span>товар</span><span>кол-во</span><span>цена</span><span>сумма</span></div>
              {LINES.map(([n, q, p, s], i) => (
                <div key={i} className="grid grid-cols-[1fr_70px_90px_90px] gap-2 border-b border-line px-4 py-2.5 text-[12.5px] last:border-b-0"><span className="font-medium">{n}</span><span className="mono">{q}</span><span className="mono">{p}</span><span className="mono font-semibold">{s}</span></div>
              ))}
            </div>
          </div>

          {/* RIGHT — Layer 2: bookkeeping (Engine) */}
          <div className="h-fit border border-line bg-paper">
            <div className="mono flex items-center justify-between border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4"><span>документы · bookkeeping</span><span className="text-ink-5">NEXX Engine</span></div>
            <div className="mono border-b border-line border-l-2 border-l-ai bg-ai-soft px-4 py-2 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">официальные документы формирует NEXX Engine на событиях заказа · отдельно от оперативного статуса</div>
            {docs.map(([name, when, st, no]) => {
              const t = DOC_TAG[st];
              return (
                <div key={name} className="border-b border-line px-4 py-3 last:border-b-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12.5px] font-semibold">{name}</span>
                    <StatusTag tone={t.tone}>{t.label}</StatusTag>
                  </div>
                  <div className="mono mt-1 flex items-center justify-between text-[10px] uppercase tracking-[0.04em] text-ink-4">
                    <span>{st === "ready" ? no : when}</span>
                    {st === "ready" && <button className="text-edge hover:underline">скачать PDF →</button>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
