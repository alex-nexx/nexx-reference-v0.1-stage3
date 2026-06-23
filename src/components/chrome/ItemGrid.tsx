"use client";
import { ReactNode, useState } from "react";

export function ItemGrid<T>({
  items,
  total,
  cols = 3,
  pages = 6,
  renderCard,
  renderRow,
}: {
  items: T[];
  total?: string;
  cols?: 2 | 3 | 4;
  pages?: number;
  renderCard: (item: T, i: number) => ReactNode;
  renderRow: (item: T, i: number) => ReactNode;
}) {
  const [view, setView] = useState<"cards" | "list">("cards");
  const [page, setPage] = useState(1);
  const colCls = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" }[cols];
  return (
    <div>
      <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
        <span className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">{items.length}{total ? ` из ${total}` : ""} · стр. {page}</span>
        <div className="flex items-center gap-3">
          <span className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">сортировка: популярные</span>
          <div className="flex border border-line">
            <button onClick={() => setView("cards")} className={`px-2.5 py-1 text-[13px] ${view === "cards" ? "bg-ink text-paper" : "text-ink-4"}`} title="Карточки">▦</button>
            <button onClick={() => setView("list")} className={`border-l border-line px-2.5 py-1 text-[13px] ${view === "list" ? "bg-ink text-paper" : "text-ink-4"}`} title="Список">☰</button>
          </div>
        </div>
      </div>

      {view === "cards" ? (
        <div className={`grid ${colCls} gap-3`}>{items.map((it, i) => renderCard(it, i))}</div>
      ) : (
        <div className="border border-line bg-paper">{items.map((it, i) => renderRow(it, i))}</div>
      )}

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
