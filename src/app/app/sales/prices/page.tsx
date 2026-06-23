"use client";
import { useState } from "react";
import Link from "next/link";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";

// US-PRICE-01..03 · Прайс-листы поставщика. R1 — один базовый (default) прайс-лист
// на всех подключённых покупателей. Персональные/контрактные цены — Phase 2 (BKG-021).
type Row = { id: number; name: string; cat: string; unit: string; price: string };
const SEED: Row[] = [
  { id: 1, name: "Говядина рибай dry-aged", cat: "Мясо", unit: "кг", price: "32.50" },
  { id: 2, name: "Свинина карбонад", cat: "Мясо", unit: "кг", price: "8.90" },
  { id: 3, name: "Куриное филе охл.", cat: "Мясо", unit: "кг", price: "6.40" },
  { id: 4, name: "Лосось норвежский, свежий", cat: "Рыба и морепродукты", unit: "кг", price: "22.80" },
  { id: 5, name: "Креветки king size 16/20", cat: "Рыба и морепродукты", unit: "кг", price: "" },
  { id: 6, name: "Оливковое масло Extra Virgin 5л", cat: "Бакалея", unit: "шт", price: "31.20" },
  { id: 7, name: "Мука пшеничная в/с 25кг", cat: "Бакалея", unit: "меш", price: "14.10" },
  { id: 8, name: "Пармезан 18 мес", cat: "Молочные продукты", unit: "кг", price: "26.40" },
  { id: 9, name: "Сливки 33% 1л", cat: "Молочные продукты", unit: "шт", price: "3.80" },
];
const EXCEL_DEMO = 9;

export default function Page() {
  const [rows, setRows] = useState<Row[]>(SEED);
  const [q, setQ] = useState("");
  const [imported, setImported] = useState(false);
  const setPrice = (id: number, price: string) => setRows((xs) => xs.map((x) => (x.id === id ? { ...x, price } : x)));
  const ql = q.trim().toLowerCase();
  const list = rows.filter((r) => !ql || r.name.toLowerCase().includes(ql));
  const filled = rows.filter((r) => r.price.trim()).length;

  return (
    <>
      <HintBar ctx="Sales · Прайс-листы" url="app.nexx.business/sales/prices" right="supplier mode" />
      <div className="px-6 py-6">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Прайс-листы</h1>
        <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">цены ваших позиций · покупатели видят их в каталоге и заказе</div>

        {/* выбор прайс-листа: R1 = только базовый */}
        <div className="mb-4 flex flex-wrap items-center gap-1.5">
          <button className="mono flex items-center gap-1.5 border border-ink bg-ink px-3 py-1.5 text-[11px] uppercase tracking-[0.05em] text-paper">Базовый · по умолчанию</button>
          <span className="mono border border-dashed border-line px-3 py-1.5 text-[11px] uppercase tracking-[0.05em] text-ink-5">+ персональные / контрактные · Phase 2</span>
        </div>

        {/* назначение + статус заполнения */}
        <div className="mb-4 grid grid-cols-[1fr_auto] items-center gap-3 border border-line bg-paper-2 px-4 py-3">
          <div className="mono text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">базовый прайс-лист назначается <span className="text-ink-3">всем подключённым покупателям</span> автоматически (R1)</div>
          <div className="flex items-center gap-2">{filled === rows.length ? <StatusTag tone="pos">заполнен · {filled}/{rows.length}</StatusTag> : <StatusTag tone="warn">заполнено {filled}/{rows.length}</StatusTag>}</div>
        </div>

        {/* импорт + Syrve */}
        <div className="mb-4 border border-line bg-paper p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">импорт прайс-листа</div>
              <div className="mono mt-1 text-[9px] uppercase tracking-[0.04em] text-ink-5">Excel · колонки: позиция, ед., цена · или синк номенклатуры из <Link href="/app/settings/integrations" className="text-edge hover:underline">Syrve →</Link></div>
            </div>
            {imported ? (
              <span className="mono text-[10px] uppercase tracking-[0.04em] text-pos">✓ распознано {EXCEL_DEMO} позиций · цены обновлены</span>
            ) : (
              <button onClick={() => setImported(true)} className="btn-fx flex-shrink-0 border border-ink bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Загрузить .xlsx (демо)</button>
            )}
          </div>
        </div>

        {/* поиск */}
        <div className="mb-3 flex items-center gap-2 border border-line bg-paper-2 px-3 py-2.5">
          <span className="text-ink-4">⌕</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск по позициям…" className="min-w-0 flex-1 bg-transparent text-[13px] outline-none" />
          {q && <button onClick={() => setQ("")} className="mono text-[11px] text-ink-4 hover:text-ink">✕</button>}
        </div>

        {/* таблица цен — цена редактируется инлайн */}
        <div className="border border-line bg-paper">
          <div className="mono grid grid-cols-[1fr_180px_70px_150px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4">
            <span>Позиция</span><span>Категория</span><span>Ед.</span><span>Цена, €</span>
          </div>
          {list.map((r) => (
            <div key={r.id} className="grid grid-cols-[1fr_180px_70px_150px] items-center gap-2 border-b border-line px-4 py-2.5 text-[12.5px] last:border-b-0 hover:bg-paper-2">
              <span className="truncate font-medium">{r.name}</span>
              <span className="mono text-[11px] text-ink-4">{r.cat}</span>
              <span className="mono text-ink-4">{r.unit}</span>
              <div className="flex items-center gap-1.5">
                <span className="mono text-ink-4">€</span>
                <input value={r.price} onChange={(e) => setPrice(r.id, e.target.value)} placeholder="—" className={`mono w-[90px] border bg-paper px-2 py-1 text-[12.5px] outline-none focus:border-ink ${r.price.trim() ? "border-line" : "border-warn"}`} />
                <span className="mono text-[9px] uppercase tracking-[0.04em] text-ink-5">/ {r.unit}</span>
              </div>
            </div>
          ))}
          {list.length === 0 && <div className="mono px-4 py-8 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">не найдено «{q}»</div>}
        </div>

        <p className="mono mt-3 border-l-2 border-edge pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">позиции берутся из <Link href="/app/sales/catalog" className="text-edge hover:underline">каталога товаров</Link> · персональные и контрактные цены под конкретных покупателей — Phase 2 (в R1 одна цена для всех)</p>
      </div>
    </>
  );
}
