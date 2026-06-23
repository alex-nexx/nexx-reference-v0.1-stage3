"use client";
import { useState } from "react";
import Link from "next/link";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";

// US-ORD-01..06 · Supplier — входящие заказы + lifecycle (confirm/ship/deliver/cancel)
type Status = "created" | "confirmed" | "shipped" | "delivered" | "accepted" | "cancelled";
type Order = { no: string; buyer: string; date: string; items: number; sum: string; status: Status };
const SEED: Order[] = [
  { no: "SO-0184", buyer: "Gobi Restaurant", date: "сегодня · 09:40", items: 6, sum: "€ 840.00", status: "created" },
  { no: "SO-0183", buyer: "SIA Catering Pro", date: "сегодня · 08:05", items: 11, sum: "€ 1,240.00", status: "created" },
  { no: "SO-0182", buyer: "SIA HoReCa Express", date: "вчера · 17:20", items: 4, sum: "€ 480.00", status: "confirmed" },
  { no: "SO-0181", buyer: "Gobi Restaurant", date: "вчера · 11:10", items: 8, sum: "€ 1,020.00", status: "shipped" },
  { no: "SO-0180", buyer: "SIA Coffee Lab", date: "18 июн", items: 3, sum: "€ 320.00", status: "delivered" },
  { no: "SO-0179", buyer: "SIA Catering Pro", date: "16 июн", items: 9, sum: "€ 1,480.00", status: "accepted" },
];
const TAG: Record<Status, { tone: "edge" | "warn" | "pos" | "neg" | "ink"; label: string }> = {
  created: { tone: "warn", label: "новый" }, confirmed: { tone: "edge", label: "подтверждён" }, shipped: { tone: "edge", label: "отгружен" },
  delivered: { tone: "pos", label: "доставлен" }, accepted: { tone: "pos", label: "принят" }, cancelled: { tone: "neg", label: "отменён" },
};
const BUCKETS: { id: Status | "all"; label: string }[] = [
  { id: "created", label: "Новые" }, { id: "confirmed", label: "Подтверждены" }, { id: "shipped", label: "Отгружены" }, { id: "delivered", label: "Доставлены" }, { id: "all", label: "Все" },
];

export default function Page() {
  const [orders, setOrders] = useState(SEED);
  const [bucket, setBucket] = useState<Status | "all">("created");
  const set = (no: string, status: Status) => setOrders((o) => o.map((x) => (x.no === no ? { ...x, status } : x)));
  const newCount = orders.filter((o) => o.status === "created").length;
  const list = bucket === "all" ? orders : orders.filter((o) => o.status === bucket);

  return (
    <>
      <HintBar ctx="Sales · Входящие заказы" url="app.nexx.business/sales/orders" right={`${newCount} новых`} />
      <div className="px-6 py-6">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Входящие заказы</h1>
        <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">заказы от подключённых покупателей · подтвердите → отгрузите → доставьте</div>

        <div className="mb-4 flex flex-wrap gap-1">
          {BUCKETS.map((b) => {
            const n = b.id === "all" ? orders.length : orders.filter((o) => o.status === b.id).length;
            return (
              <button key={b.id} onClick={() => setBucket(b.id)} className={`mono flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase tracking-[0.05em] ${bucket === b.id ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>
                {b.label}<span className={`mono border px-[5px] py-px text-[10px] ${bucket === b.id ? "border-paper/40 text-paper" : "border-line bg-paper-2 text-ink-5"}`}>{n}</span>
              </button>
            );
          })}
        </div>

        {list.length === 0 ? (
          <div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">нет заказов в этом статусе</div>
        ) : (
          <div className="border border-line bg-paper">
            <div className="mono grid grid-cols-[100px_1fr_130px_60px_110px_110px_180px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4">
              <span>№</span><span>Покупатель</span><span>Дата</span><span>Поз.</span><span>Сумма</span><span>Статус</span><span>Действия</span>
            </div>
            {list.map((o) => {
              const t = TAG[o.status];
              return (
                <div key={o.no} className="grid grid-cols-[100px_1fr_130px_60px_110px_110px_180px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0 hover:bg-paper-2">
                  <Link href="/app/sales/orders/detail" className="mono text-edge hover:underline">{o.no}</Link>
                  <span className="truncate font-medium">{o.buyer}</span>
                  <span className="mono text-[11px] text-ink-4">{o.date}</span>
                  <span className="mono">{o.items}</span>
                  <span className="mono font-semibold">{o.sum}</span>
                  <span><StatusTag tone={t.tone}>{t.label}</StatusTag></span>
                  <div className="flex items-center gap-1.5">
                    {o.status === "created" && (<>
                      <button onClick={() => set(o.no, "confirmed")} className="btn-fx bg-ink px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-paper hover:bg-edge">Подтвердить</button>
                      <button onClick={() => set(o.no, "cancelled")} className="btn-fx border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-neg hover:border-neg">Отклонить</button>
                    </>)}
                    {o.status === "confirmed" && <button onClick={() => set(o.no, "shipped")} className="btn-fx bg-ink px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-paper hover:bg-edge">Отгрузить</button>}
                    {o.status === "shipped" && <button onClick={() => set(o.no, "delivered")} className="btn-fx bg-ink px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-paper hover:bg-edge">Доставлено</button>}
                    {o.status === "delivered" && <span className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">ждёт приёмки покупателем</span>}
                    {o.status === "accepted" && <span className="mono text-[10px] uppercase tracking-[0.04em] text-pos">✓ закрыт</span>}
                    {o.status === "cancelled" && <span className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">—</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
