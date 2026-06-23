"use client";
import { useState } from "react";
import Link from "next/link";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { SectionHead } from "@/components/ui";

const TABS = [
  { label: "Главная", href: "/companies" },
  { label: "Поставщики", href: "/companies/suppliers", count: "1,840" },
  { label: "Провайдеры услуг", href: "/companies/contractors", count: "620" },
  { label: "Партнёры", href: "/companies/partners", count: "24" },
  { label: "Подключённые", href: "/companies/connected", count: "38" },
  { label: "Рейтинги", href: "/companies/ratings" },
];

type Row = { name: string; cat: string; score: string; dir: "up" | "down" | "flat"; delta: string; reviews: number };
type Cat = { id: string; label: string; rows: Row[] };
const CATS: Cat[] = [
  {
    id: "goods", label: "Поставщики товаров",
    rows: [
      { name: "SIA REATON FOOD", cat: "мясо · рыба · бакалея", score: "4.9", dir: "up", delta: "+2", reviews: 128 },
      { name: "SIA RODANS", cat: "мясо", score: "4.8", dir: "flat", delta: "", reviews: 94 },
      { name: "SIA SANITEX", cat: "Promocash · бакалея", score: "4.7", dir: "up", delta: "+1", reviews: 210 },
      { name: "AS Rīgas Piena kombināts", cat: "молочные продукты", score: "4.7", dir: "flat", delta: "", reviews: 76 },
      { name: "SIA Salas Zivis", cat: "рыба · морепродукты", score: "4.6", dir: "up", delta: "+1", reviews: 61 },
      { name: "AS Konig Distribution", cat: "напитки · бакалея", score: "4.5", dir: "down", delta: "−1", reviews: 88 },
      { name: "SIA Amber Distribution", cat: "алкоголь", score: "4.4", dir: "flat", delta: "", reviews: 53 },
      { name: "SIA Duna Brewery", cat: "крафт · пиво", score: "4.3", dir: "up", delta: "+3", reviews: 29 },
    ],
  },
  {
    id: "services", label: "Провайдеры услуг",
    rows: [
      { name: "ITHS · AI Resto Architect", cat: "IT · AI · POS", score: "5.0", dir: "up", delta: "+1", reviews: 47 },
      { name: "SIA BalticAccount", cat: "бухгалтерия", score: "4.8", dir: "flat", delta: "", reviews: 132 },
      { name: "SIA IT Baltic Hub", cat: "IT · POS", score: "4.7", dir: "down", delta: "−1", reviews: 58 },
      { name: "SIA MakeMedia", cat: "маркетинг", score: "4.6", dir: "up", delta: "+2", reviews: 41 },
      { name: "SIA LegalCo Baltic", cat: "юр. услуги", score: "4.5", dir: "flat", delta: "", reviews: 33 },
      { name: "SIA CleanPro", cat: "клининг", score: "4.3", dir: "up", delta: "+1", reviews: 22 },
    ],
  },
  {
    id: "apps", label: "Вендоры приложений",
    rows: [
      { name: "ITHS", cat: "RestoAudit · CalcBuilder", score: "4.9", dir: "up", delta: "+1", reviews: 64 },
      { name: "SIA Smarttek", cat: "PriceWatcher", score: "4.6", dir: "flat", delta: "", reviews: 38 },
      { name: "UAB AppForge", cat: "RestoReserve", score: "4.4", dir: "up", delta: "+2", reviews: 27 },
      { name: "SIA DocFlow Labs", cat: "DocFlow · e-invoice", score: "4.2", dir: "flat", delta: "", reviews: 19 },
    ],
  },
];

const deltaCls = { up: "text-pos", down: "text-neg", flat: "text-ink-5" } as const;
const arrow = { up: "↑", down: "↓", flat: "—" } as const;

export default function Page() {
  const [cat, setCat] = useState(CATS[0].id);
  const active = CATS.find((c) => c.id === cat)!;
  return (
    <>
      <HintBar ctx="База компаний · Рейтинги" url="nexx.business/companies/ratings" right="рейтинги рынка" />
      <SectionHeader crumb="База компаний" base="/companies" tabs={TABS} searchPlaceholder="Поиск по компаниям…" />
      <div className="mx-auto max-w-shell px-6 py-6">
        <SectionHead eyebrow="★ рейтинги рынка · обновляются еженедельно" title="Рейтинги компаний" />

        <div className="mb-5 flex flex-wrap gap-1">
          {CATS.map((c) => (
            <button key={c.id} onClick={() => setCat(c.id)} className={`mono flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase tracking-[0.05em] ${cat === c.id ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>
              {c.label}<span className={`mono border px-[5px] py-px text-[10px] ${cat === c.id ? "border-paper/40 text-paper" : "border-line bg-paper-2 text-ink-5"}`}>{c.rows.length}</span>
            </button>
          ))}
        </div>

        <div className="border border-line bg-paper">
          <div className="mono grid grid-cols-[44px_1fr_140px_90px_90px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4">
            <span>#</span><span>Компания</span><span>Отзывов</span><span>Рейтинг</span><span>Тренд</span>
          </div>
          {active.rows.map((r, i) => (
            <Link key={r.name} href="/companies/profile" className="grid grid-cols-[44px_1fr_140px_90px_90px] items-center gap-2 border-b border-line px-4 py-3 last:border-b-0 hover:bg-paper-2">
              <span className="mono text-center text-[13px] font-semibold text-ink-4">{i + 1}</span>
              <div className="min-w-0"><div className="truncate text-[13px] font-semibold">{r.name}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.04em] text-ink-4">{r.cat}</div></div>
              <span className="mono text-[11px] text-ink-4">{r.reviews} отзывов</span>
              <span className="mono text-[14px] font-semibold text-warn">★ {r.score}</span>
              <span className={`mono text-[11px] ${deltaCls[r.dir]}`}>{arrow[r.dir]}{r.delta}</span>
            </Link>
          ))}
        </div>
        <p className="mono mt-3 text-[10px] uppercase tracking-[0.04em] text-ink-4">★ средневзвешенный рейтинг по отзывам подключённых компаний · топ по категории</p>
      </div>
    </>
  );
}
