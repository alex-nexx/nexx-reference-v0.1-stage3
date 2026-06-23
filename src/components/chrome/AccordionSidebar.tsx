"use client";
import { useState } from "react";

export type AccCat = { label: string; count?: string; sub?: { label: string; count?: string }[] };
export type AccFilter = { heading: string; options: string[] };

export function AccordionSidebar({
  title = "Категории",
  allLabel,
  allCount,
  cats,
  filters,
  activeSub,
  defaultOpen,
}: {
  title?: string;
  allLabel: string;
  allCount?: string;
  cats: AccCat[];
  filters: AccFilter[];
  activeSub?: string;
  defaultOpen?: string;
}) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  return (
    <aside className="min-h-[700px] w-[252px] flex-shrink-0 border-r border-line bg-paper px-3.5 py-4">
      <div className="mono mb-2 text-[10px] uppercase tracking-[0.1em] text-ink-4">{title}</div>
      <div className="mb-1 flex items-center gap-2 border border-line bg-paper-2 px-2.5 py-2">
        <span className="flex h-3.5 w-3.5 items-center justify-center bg-ink text-[10px] leading-none text-paper">✓</span>
        <span className="flex-1 text-[12.5px] font-semibold">{allLabel}</span>
        {allCount && <span className="mono text-[10px] text-ink-4">{allCount}</span>}
      </div>
      {cats.map((c) => {
        const expanded = open === c.label;
        return (
          <div key={c.label}>
            <button onClick={() => setOpen(expanded ? null : c.label)} className={`flex w-full items-center px-2 py-1.5 text-left text-[12px] ${expanded ? "font-semibold" : "font-medium"}`}>
              <span className="flex-1">{c.label}</span>
              {c.sub && <span className="mono mr-1 text-[11px] text-ink-3">{expanded ? "▾" : "▸"}</span>}
              {c.count && <span className="mono min-w-[42px] text-right text-ink-4">{c.count}</span>}
            </button>
            {expanded && c.sub && (
              <div className="ml-2 border-l border-line">
                {c.sub.map((s) => (
                  <button key={s.label} className={`flex w-full items-center py-1.5 pl-3 pr-2 text-left text-[12px] ${activeSub === s.label ? "bg-paper-2 font-semibold shadow-[inset_2px_0_0_theme(colors.ink.DEFAULT)]" : "text-ink-3 hover:text-ink"}`}>
                    <span className="flex-1">{s.label}</span>
                    {s.count && <span className="mono text-ink-4">{s.count}</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {filters.map((f) => (
        <div key={f.heading} className="mt-4">
          <div className="mono mb-1 text-[10px] uppercase tracking-[0.1em] text-ink-4">{f.heading}</div>
          {f.options.map((o) => (
            <label key={o} className="flex cursor-pointer items-center gap-2 px-2 py-1.5 text-[12px]">
              <span className="h-3.5 w-3.5 border border-ink-3" />
              <span className="flex-1">{o}</span>
            </label>
          ))}
        </div>
      ))}
    </aside>
  );
}
