"use client";
import Link from "next/link";
import { useRef, useState } from "react";

export function SupplierHover({ name }: { name: string }) {
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enter = () => { if (timer.current) clearTimeout(timer.current); setShow(true); };
  const leave = () => { timer.current = setTimeout(() => setShow(false), 2500); }; // 2.5s grace
  return (
    <div className="relative mb-3 inline-block" onMouseEnter={enter} onMouseLeave={leave}>
      <Link href="/catalog/supplier" className="mono inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.06em] text-edge hover:underline">
        {name} · профиль поставщика →
      </Link>
      {show && (
        <div className="absolute left-0 top-full z-50 mt-1.5 w-[300px] border border-line bg-paper p-4 shadow-[0_8px_24px_rgba(10,10,12,0.12)]" onMouseEnter={enter} onMouseLeave={leave}>
          <div className="mb-3 flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center bg-ink text-[14px] font-semibold text-paper">{name.replace(/^SIA |^AS /, "")[0]}</span>
            <div>
              <div className="text-[13.5px] font-semibold">{name}</div>
              <div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">поставщик · мясо, рыба</div>
            </div>
          </div>
          <div className="space-y-1.5 border-t border-line pt-3">
            {[["Регион", "Латвия · Рига"], ["SKU в каталоге", "420"], ["Рейтинг", "★ 4.9 / 5"], ["На платформе", "с 2024"]].map(([k, v]) => (
              <div key={k} className="flex justify-between text-[11.5px]"><span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span><span className="font-medium">{v}</span></div>
            ))}
          </div>
          <div className="mt-3 border-t border-line pt-2.5 text-right">
            <Link href="/catalog/supplier" className="mono text-[10px] uppercase tracking-[0.05em] text-edge hover:underline">смотреть профиль →</Link>
          </div>
        </div>
      )}
    </div>
  );
}
