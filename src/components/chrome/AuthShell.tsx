"use client";
import Link from "next/link";
import { useState } from "react";

// i18n switch-point. Основной язык платформы — LV (Tech Spec §15.2), EN/RU — дополнительные.
// В макете контент на RU; словари LV/EN заполняются на этапе разработки.
const LANGS = ["LV", "EN", "RU"] as const;

// Сплит-layout: слева бренд-панель (лого + value), справа форма.
export function AuthShell({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<(typeof LANGS)[number]>("RU");
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* LEFT — бренд */}
      <div className="flex flex-col justify-between bg-ink px-8 py-8 text-paper md:w-[44%] md:px-12 md:py-12">
        <Link href="/" className="flex items-center gap-2.5 text-[18px] font-semibold tracking-[-0.04em] text-paper">
          <span className="relative h-4 w-4 bg-paper"><span className="absolute right-0 top-0 h-[6px] w-[6px] bg-edge" /></span>
          NEXX
        </Link>
        <div className="hidden md:block">
          <div className="mono mb-3 text-[10px] uppercase tracking-[0.14em] text-edge">b2b рынок HoReCa · Baltic</div>
          <h2 className="max-w-[360px] text-[26px] font-medium leading-[1.2] tracking-[-0.02em]">Закупки, продажи и приложения для бизнеса — на одной платформе</h2>
          <div className="mono mt-8 space-y-2.5 text-[11px] uppercase tracking-[0.04em] text-paper/60">
            <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-edge" /> единый каталог товаров и поставщиков</div>
            <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-pos" /> заказы, связи и документы в одном месте</div>
            <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-ai" /> приложения и AI поверх ваших данных</div>
          </div>
        </div>
        <div className="mono text-[9px] uppercase tracking-[0.06em] text-paper/40">© NEXX.business</div>
      </div>

      {/* RIGHT — форма */}
      <div className="flex flex-1 flex-col bg-paper">
        <div className="flex justify-end px-6 py-4 md:px-10">
          <div className="flex border border-line">
            {LANGS.map((l) => (
              <button key={l} onClick={() => setLang(l)} className={`mono px-2 py-1 text-[10px] uppercase tracking-[0.06em] ${l === lang ? "bg-ink text-paper" : "text-ink-4 hover:text-ink"}`}>{l}</button>
            ))}
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-12 md:px-10">
          <div className="w-full max-w-[400px]">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function AuthField({ label, type = "text", placeholder, hint, defaultValue }: { label: string; type?: string; placeholder?: string; hint?: string; defaultValue?: string }) {
  return (
    <div>
      <label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">{label}</label>
      <input type={type} placeholder={placeholder} defaultValue={defaultValue} className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" />
      {hint && <p className="mono mt-1 text-[9px] uppercase tracking-[0.04em] text-ink-5">{hint}</p>}
    </div>
  );
}

// Кнопка-CTA, ведущая по ссылке (Button из @/components/ui не навигирует — для флоу нужен Link).
export function AuthCta({ href, children, tone = "ink" }: { href: string; children: React.ReactNode; tone?: "ink" | "pos" }) {
  const bg = tone === "pos" ? "bg-pos hover:opacity-90" : "bg-ink hover:bg-edge";
  return (
    <Link href={href} className={`btn-fx flex w-full items-center justify-center gap-2 ${bg} px-4 py-2.5 text-[12.5px] font-medium text-paper`}>
      {children}
    </Link>
  );
}
