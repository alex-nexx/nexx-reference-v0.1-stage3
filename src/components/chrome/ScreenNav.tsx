"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PHASES } from "@/lib/screens";

// Dev-навигатор по экранам. Плавающая кнопка скрыта;
// открыть/закрыть — Ctrl/Cmd+Shift+E, закрыть — Esc.
export function ScreenNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  if (!open) return null;
  return (
    <div className="mono fixed right-2.5 top-2.5 z-[1000] flex max-h-[88vh] max-w-[640px] flex-wrap items-start gap-[2px] overflow-auto bg-ink p-1.5 shadow-2xl">
      <div className="flex w-full items-center justify-between px-1.5 pb-1">
        <span className="text-[8px] uppercase tracking-[0.14em] text-edge">навигатор экранов · Ctrl+Shift+E</span>
        <button onClick={() => setOpen(false)} className="px-1 text-[11px] leading-none text-ink-5 hover:text-paper">✕</button>
      </div>
      {PHASES.map((ph) => (
        <div key={ph.group} className="w-full">
          <div className="px-1.5 pb-0.5 pt-1.5 text-[8px] uppercase tracking-[0.14em] text-edge">{ph.group}</div>
          <div className="flex flex-wrap gap-[2px]">
            {ph.screens.map((s) => {
              const active = pathname === s.path;
              return (
                <Link
                  key={s.id}
                  href={s.path}
                  onClick={() => setOpen(false)}
                  className={`px-[7px] py-[4px] text-[8.5px] uppercase tracking-[0.02em] ${
                    active ? "bg-paper text-ink" : "text-ink-5 hover:text-paper"
                  } ${s.exemplar ? "" : "opacity-70"}`}
                  title={s.exemplar ? "" : "заглушка (layout без контента)"}
                >
                  {s.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// Тёмная dev-плашка контекста убрана из интерфейса (больше не нужна).
// Компонент оставлен no-op, чтобы не править ~70 мест вызова; контекст экрана
// при необходимости смотрим в dev-навигаторе (Ctrl+Shift+E).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function HintBar(_props: { ctx: string; url: string; right?: string }) {
  return null;
}

export function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <div className="mx-auto max-w-shell px-6 py-16">
      <div className="border border-line bg-paper-2 p-12 text-center">
        <div className="mono mb-3 text-[10px] uppercase tracking-[0.12em] text-ink-4">экран · заглушка</div>
        <div className="mb-3 text-[24px] font-medium tracking-[-0.02em]">{title}</div>
        <p className="mx-auto max-w-[520px] text-[13px] text-ink-3">{note}</p>
        <p className="mono mx-auto mt-6 max-w-[520px] text-[10.5px] uppercase tracking-[0.05em] text-ink-5">
          layout и навигация на месте · контент добавляется по мокапу
        </p>
      </div>
    </div>
  );
}
