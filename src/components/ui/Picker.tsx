"use client";
import { useState } from "react";

// Единый flat/sharp дроп-даун в стиле площадки (как выбор страны в онбординге).
// Полностью кастомный список (не нативный <select>). Опции — строки или {value,label}.
export type PickerOpt = string | { value: string; label: string };
const norm = (o: PickerOpt) => (typeof o === "string" ? { value: o, label: o } : o);

export function Picker({ label, options, value, onChange, compact, className }: {
  label?: string;
  options: PickerOpt[];
  value: string;
  onChange: (v: string) => void;
  compact?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const opts = options.map(norm);
  const current = opts.find((o) => o.value === value)?.label ?? value;
  const pad = compact ? "px-2.5 py-1.5 text-[11.5px]" : "px-3 py-2.5 text-[13px]";

  const field = (
    <div className={`relative ${label ? "mt-1.5" : ""}`}>
      <button type="button" onClick={() => setOpen((o) => !o)} className={`flex w-full items-center justify-between gap-2 border bg-paper ${pad} ${open ? "border-ink" : "border-line hover:border-ink"}`}>
        <span className="truncate text-left">{current}</span>
        <span className="mono text-[10px] text-ink-4">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[280px] overflow-auto border border-line bg-paper shadow-[0_8px_24px_rgba(10,10,12,0.14)]">
            {opts.map((o) => (
              <button key={o.value} type="button" onClick={() => { onChange(o.value); setOpen(false); }} className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[12.5px] hover:bg-paper-2 ${o.value === value ? "bg-edge-soft font-semibold" : ""}`}>
                <span className="truncate">{o.label}</span>
                {o.value === value && <span className="mono text-[10px] text-edge">✓</span>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );

  if (!label) return <div className={className}>{field}</div>;
  return (
    <div className={className}>
      <label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">{label}</label>
      {field}
    </div>
  );
}
