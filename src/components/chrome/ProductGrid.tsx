"use client";
import Link from "next/link";
import { useState } from "react";

export type Prod = { sup: string; name: string; price: string; badge?: string; tone?: "promo" | "edge" | "lot"; others?: number };

const badgeBg = { promo: "bg-promo", edge: "bg-edge", lot: "bg-lot" } as const;

export function ProductGrid({ products, pages = 6 }: { products: Prod[]; pages?: number }) {
  const [view, setView] = useState<"cards" | "list">("cards");
  const [page, setPage] = useState(1);
  return (
    <div>
      <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
        <span className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">{products.length} из 340 · стр. {page}</span>
        <div className="flex items-center gap-3">
          <span className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">сортировка: популярные</span>
          <div className="flex border border-line">
            <button onClick={() => setView("cards")} className={`px-2.5 py-1 text-[13px] ${view === "cards" ? "bg-ink text-paper" : "text-ink-4"}`} title="Карточки">▦</button>
            <button onClick={() => setView("list")} className={`border-l border-line px-2.5 py-1 text-[13px] ${view === "list" ? "bg-ink text-paper" : "text-ink-4"}`} title="Список">☰</button>
          </div>
        </div>
      </div>

      {view === "cards" ? (
        <div className="grid grid-cols-4 gap-3">
          {products.map((p, i) => (
            <Link key={i} href="/catalog/product" className="relative block border border-line bg-paper pb-3 hover:border-ink">
              {p.badge && <span className={`mono absolute right-0 top-0 z-[2] px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em] text-paper ${badgeBg[p.tone ?? "promo"]}`}>{p.badge}</span>}
              <div className="flex h-[120px] items-center justify-center bg-paper-2"><span className="mono text-[9px] tracking-[0.1em] text-ink-5">PRODUCT</span></div>
              <div className="mono mx-3.5 mb-1 mt-3 text-[9px] uppercase tracking-[0.05em] text-ink-4">{p.sup}{p.others ? <span className="ml-1 text-edge">+{p.others} пост.</span> : null}</div>
              <div className="mx-3.5 mb-2.5 min-h-[34px] text-[13px] font-semibold leading-tight">{p.name}</div>
              <div className="mx-3.5 flex items-center justify-between"><span className="mono text-[15px] font-semibold">{p.price}<span className="text-[9px] text-ink-4">/кг · без НДС</span></span><span className="flex h-7 w-7 items-center justify-center border border-line-2 text-[15px]">+</span></div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="border border-line bg-paper">
          {products.map((p, i) => (
            <Link key={i} href="/catalog/product" className="flex items-center gap-4 border-b border-line px-4 py-3 last:border-b-0 hover:bg-paper-2">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center bg-paper-2"><span className="mono text-[8px] text-ink-5">IMG</span></div>
              <div className="flex-1"><div className="text-[13px] font-semibold">{p.name}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{p.sup}{p.others ? <span className="ml-1 text-edge">+{p.others} пост.</span> : null}</div></div>
              {p.badge && <span className={`mono px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em] text-paper ${badgeBg[p.tone ?? "promo"]}`}>{p.badge}</span>}
              <span className="mono w-20 text-right text-[14px] font-semibold">{p.price}<span className="text-[9px] text-ink-4">/кг</span></span>
              <span className="flex h-7 w-7 items-center justify-center border border-line-2 text-[15px]">+</span>
            </Link>
          ))}
        </div>
      )}

      {/* pagination */}
      <div className="mt-6 flex items-center justify-center gap-1">
        <button onClick={() => setPage(Math.max(1, page - 1))} className="mono border border-line px-2.5 py-1.5 text-[11px] text-ink-4 hover:border-ink">←</button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button key={n} onClick={() => setPage(n)} className={`mono border px-3 py-1.5 text-[11px] ${n === page ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>{n}</button>
        ))}
        <button onClick={() => setPage(Math.min(pages, page + 1))} className="mono border border-line px-2.5 py-1.5 text-[11px] text-ink-4 hover:border-ink">→</button>
      </div>
    </div>
  );
}
