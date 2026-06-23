"use client";
import { useState } from "react";
import { CATEGORY_TREE, SUPPLIERS, catName, groupSupplierCount } from "@/lib/horeca";

export type Cat = { label: string; count: string; sub?: { label: string; count: string }[] };

// Real HoReCa category tree (ru). Counts = number of suppliers in the group/subgroup.
export const CATS: Cat[] = CATEGORY_TREE.map((g) => ({
  label: catName(g.name, "ru"),
  count: String(groupSupplierCount(g)),
  sub: g.subgroups.map((s) => ({ label: catName(s.name, "ru"), count: String(s.suppliers.length) })),
}));

// Supplier filter from the real 25, alphabetical.
const SUPPLIER_OPTIONS = [...SUPPLIERS].sort((a, b) => a.name.localeCompare(b.name, "ru")).map((s) => s.name);

const FILTERS: { heading: string; options: string[] }[] = [
  { heading: "Тип предложения", options: ["Обычная цена", "Акции и скидки", "Group Buy лоты", "Новые на платформе"] },
  { heading: "Поставщик", options: SUPPLIER_OPTIONS },
  { heading: "Наличие", options: ["В наличии", "Под заказ"] },
  { heading: "Сертификаты", options: ["BIO / Органик", "Halal", "Local Latvia", "EU Quality"] },
];

export type Pick = { label: string; group?: string; sub?: string; filterLabel?: string };

export function CatalogSidebar({ activeSub, onPick }: { activeSub?: string; onPick?: (p: Pick) => void }) {
  const [open, setOpen] = useState<string | null>(CATS[0]?.label ?? null);
  return (
    <aside className="min-h-[700px] w-[252px] flex-shrink-0 border-r border-line bg-paper px-3.5 py-4">
      <div className="mono mb-2 text-[10px] uppercase tracking-[0.1em] text-ink-4">Категории</div>
      <button onClick={() => onPick?.({ label: "Все категории" })} className="mb-1 flex w-full items-center gap-2 border border-line bg-paper-2 px-2.5 py-2 text-left hover:border-ink">
        <span className="flex h-3.5 w-3.5 items-center justify-center bg-ink text-[10px] leading-none text-paper">✓</span>
        <span className="flex-1 text-[12.5px] font-semibold">Все категории</span>
        <span className="mono text-[10px] text-ink-4">{SUPPLIERS.length} пост.</span>
      </button>
      {CATS.map((c) => {
        const expanded = open === c.label;
        return (
          <div key={c.label}>
            <div className={`flex w-full items-center px-2 py-1.5 text-[12px] ${expanded ? "font-semibold" : "font-medium"}`}>
              <button onClick={() => { onPick?.({ label: c.label, group: c.label }); if (c.sub) setOpen(c.label); }} className="flex-1 text-left hover:text-edge">{c.label}</button>
              {c.sub && <button onClick={() => setOpen(expanded ? null : c.label)} className="mono mr-1 px-1 text-[11px] text-ink-3 hover:text-ink">{expanded ? "▾" : "▸"}</button>}
              <span className="mono min-w-[42px] text-right text-ink-4">{c.count}</span>
            </div>
            {expanded && c.sub && (
              <div className="ml-2 border-l border-line">
                {c.sub.map((s) => (
                  <button key={s.label} onClick={() => onPick?.({ label: s.label, group: c.label, sub: s.label })} className={`flex w-full items-center py-1.5 pl-3 pr-2 text-left text-[12px] ${activeSub === s.label ? "bg-paper-2 font-semibold shadow-[inset_2px_0_0_theme(colors.ink.DEFAULT)]" : "text-ink-3 hover:text-ink"}`}>
                    <span className="flex-1">{s.label}</span>
                    <span className="mono text-ink-4">{s.count}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {FILTERS.map((f) => (
        <div key={f.heading} className="mt-4">
          <div className="mono mb-1 text-[10px] uppercase tracking-[0.1em] text-ink-4">{f.heading}</div>
          {f.options.map((o) => (
            <button key={o} onClick={() => onPick?.({ label: o, filterLabel: o })} className="flex w-full cursor-pointer items-center gap-2 px-2 py-1.5 text-left text-[12px] hover:text-edge">
              <span className="h-3.5 w-3.5 flex-shrink-0 border border-ink-3" />
              <span className="flex-1">{o}</span>
            </button>
          ))}
        </div>
      ))}
    </aside>
  );
}
