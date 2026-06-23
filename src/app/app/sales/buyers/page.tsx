"use client";
import { useState } from "react";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";

// US-REL-07 · Supplier — мои покупатели (активные связи) с suspend/resume/terminate
type Status = "active" | "suspended" | "terminated";
type Buyer = { id: string; name: string; city: string; since: string; orders30: number; revenue: string; status: Status };
const SEED: Buyer[] = [
  { id: "b1", name: "Gobi Restaurant", city: "Rīga", since: "с 03.2026", orders30: 14, revenue: "€ 8,420", status: "active" },
  { id: "b2", name: "SIA Catering Pro", city: "Rīga", since: "с 01.2026", orders30: 9, revenue: "€ 5,180", status: "active" },
  { id: "b3", name: "SIA Event Force", city: "Rīga", since: "с 02.2026", orders30: 0, revenue: "€ 0", status: "suspended" },
  { id: "b4", name: "SIA HoReCa Express", city: "Liepāja", since: "с 12.2025", orders30: 6, revenue: "€ 2,940", status: "active" },
];
const TAG: Record<Status, { tone: "pos" | "warn" | "neg"; label: string }> = {
  active: { tone: "pos", label: "активен" }, suspended: { tone: "warn", label: "приостановлен" }, terminated: { tone: "neg", label: "отключён" },
};

export default function Page() {
  const [buyers, setBuyers] = useState(SEED);
  const set = (id: string, status: Status) => setBuyers((b) => b.map((x) => (x.id === id ? { ...x, status } : x)));
  const active = buyers.filter((b) => b.status === "active").length;
  const list = buyers.filter((b) => b.status !== "terminated");

  return (
    <>
      <HintBar ctx="Sales · Мои покупатели" url="app.nexx.business/sales/buyers" right={`${active} активных`} />
      <div className="px-6 py-6">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Мои покупатели</h1>
        <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">компании с активной связью · приостановка блокирует приём новых заказов</div>

        <div className="border border-line bg-paper">
          <div className="mono grid grid-cols-[1fr_120px_90px_110px_110px_180px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4">
            <span>Покупатель</span><span>Связь</span><span>Заказов 30д</span><span>Оборот 30д</span><span>Статус</span><span>Действия</span>
          </div>
          {list.map((b) => {
            const t = TAG[b.status];
            return (
              <div key={b.id} className="grid grid-cols-[1fr_120px_90px_110px_110px_180px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="mono flex h-8 w-8 flex-shrink-0 items-center justify-center bg-pos-soft text-[11px] font-semibold text-pos">{b.name.replace(/^(SIA|AS)\s+/i, "").slice(0, 2).toUpperCase()}</span>
                  <div className="min-w-0"><div className="truncate font-medium">{b.name}</div><div className="mono text-[9px] uppercase tracking-[0.04em] text-ink-4">{b.city}</div></div>
                </div>
                <span className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">{b.since}</span>
                <span className="mono">{b.orders30}</span>
                <span className="mono font-semibold">{b.revenue}</span>
                <span><StatusTag tone={t.tone}>{t.label}</StatusTag></span>
                <div className="flex items-center gap-1.5">
                  {b.status === "active" && <button onClick={() => set(b.id, "suspended")} className="btn-fx border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] hover:border-ink">Приостановить</button>}
                  {b.status === "suspended" && <button onClick={() => set(b.id, "active")} className="btn-fx border border-pos px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-pos hover:bg-pos hover:text-paper">Возобновить</button>}
                  <button onClick={() => set(b.id, "terminated")} className="btn-fx border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-neg hover:border-neg">Отключить</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
