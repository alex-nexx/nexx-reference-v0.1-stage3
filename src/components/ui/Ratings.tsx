"use client";
import { useState } from "react";
import Link from "next/link";

type Row = { name: string; cat: string; score: string; dir: "up" | "down" | "flat"; delta: string };
type Tab = { id: string; label: string; rows: Row[] };

const TABS: Tab[] = [
  {
    id: "goods",
    label: "Поставщики товаров",
    rows: [
      { name: "SIA REATON FOOD", cat: "мясо · рыба", score: "4.9", dir: "up", delta: "+2" },
      { name: "SIA RODANS", cat: "мясо", score: "4.8", dir: "flat", delta: "" },
      { name: "SIA SANITEX", cat: "Promocash", score: "4.7", dir: "up", delta: "+1" },
    ],
  },
  {
    id: "services",
    label: "Провайдеры услуг",
    rows: [
      { name: "ITHS · AI Resto Architect", cat: "IT · AI · POS", score: "5.0", dir: "up", delta: "+1" },
      { name: "SIA BalticAccount", cat: "бухгалтерия", score: "4.8", dir: "flat", delta: "" },
      { name: "SIA IT Baltic Hub", cat: "IT · POS", score: "4.7", dir: "down", delta: "−1" },
    ],
  },
  {
    id: "apps",
    label: "Вендоры приложений",
    rows: [
      { name: "ITHS", cat: "RestoAudit · CalcBuilder", score: "4.9", dir: "up", delta: "+1" },
      { name: "SIA Smarttek", cat: "PriceWatcher", score: "4.6", dir: "flat", delta: "" },
      { name: "UAB AppForge", cat: "RestoReserve", score: "4.4", dir: "up", delta: "+2" },
    ],
  },
];

const deltaCls = { up: "text-pos", down: "text-neg", flat: "text-ink-5" } as const;
const arrow = { up: "↑", down: "↓", flat: "—" } as const;

export function Ratings({ fill = false }: { fill?: boolean }) {
  const [tab, setTab] = useState(TABS[0].id);
  const active = TABS.find((t) => t.id === tab)!;
  return (
    <div className={`flex flex-col border border-line bg-paper ${fill ? "flex-1" : ""}`}>
      <div className="mono flex items-center gap-2 border-b border-line px-3.5 py-3 text-[10px] uppercase tracking-[0.06em] text-ink-4">
        <span className="bg-warn px-1.5 py-0.5 text-[9px] text-paper">★</span> рейтинги рынка · топ-3
      </div>
      <div className="flex border-b border-line">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`mono flex-1 border-r border-line px-1 py-2.5 text-[9px] uppercase tracking-[0.02em] last:border-r-0 ${
              t.id === tab ? "bg-ink text-paper" : "bg-paper text-ink-4"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className={fill ? "flex-1" : ""}>
        {active.rows.map((r, i) => (
          <Link key={i} href="/companies/ratings" className="flex items-center gap-2.5 border-b border-line px-3.5 py-2.5 hover:bg-paper-2">
            <span className="mono w-3.5 text-center text-[12px] font-semibold text-ink-4">{i + 1}</span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="truncate text-[12.5px] font-semibold">{r.name}</span>
              <span className="mono text-[9px] uppercase tracking-[0.04em] text-ink-4">{r.cat}</span>
            </span>
            <span className="mono text-[12px] font-semibold">★ {r.score}</span>
            <span className={`mono w-[30px] text-right text-[10px] ${deltaCls[r.dir]}`}>{arrow[r.dir]}{r.delta}</span>
          </Link>
        ))}
      </div>
      <div className="border-t border-line p-3.5">
        <Link href="/companies/ratings" className="block bg-ink py-2.5 text-center text-[12px] font-semibold text-paper hover:bg-edge">Все рейтинги →</Link>
      </div>
    </div>
  );
}
