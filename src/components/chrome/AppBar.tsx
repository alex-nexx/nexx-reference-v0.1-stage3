"use client";
import { useMode } from "@/components/chrome/ModeContext";

export function AppBar({ name, tagline }: { name: string; tagline: string }) {
  const { company } = useMode();
  return (
    <div className="flex items-center gap-3 border-b border-line bg-paper px-6 py-3">
      <span className="relative flex h-7 w-7 items-center justify-center bg-ai text-[13px] font-semibold text-paper">
        {name[0]}
        <span className="absolute right-0 top-0 h-[5px] w-[5px] bg-paper" />
      </span>
      <span className="text-[14px] font-semibold tracking-[-0.02em]">{name}</span>
      <span className="mono text-[9px] uppercase tracking-[0.06em] text-ai">app market · powered by NEXX</span>
      <span className="mono ml-auto flex items-center gap-2 border border-line px-3 py-1 text-[11px]">
        <span className="text-ink-4">компания</span>
        <span className="font-medium">{company.name}</span>
        <span className="text-ink-4">⌄</span>
      </span>
      <span className="mono text-[10px] uppercase tracking-[0.05em] text-ink-4">{tagline}</span>
    </div>
  );
}
