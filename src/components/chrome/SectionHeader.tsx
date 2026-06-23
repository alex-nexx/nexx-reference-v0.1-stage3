"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = { label: string; href: string; count?: string; dot?: "promo" | "lot" | "svc" | "partner"; exact?: boolean };

const dotCls = { promo: "bg-promo", lot: "bg-lot", svc: "bg-svc", partner: "bg-partner" } as const;

export function SectionHeader({
  crumb,
  base,
  tabs,
  searchPlaceholder,
  query,
  onQuery,
}: {
  crumb: string;
  base: string;
  tabs: Tab[];
  searchPlaceholder: string;
  query?: string;        // когда заданы query/onQuery — поле становится управляемым (in-place поиск)
  onQuery?: (v: string) => void;
}) {
  const pathname = usePathname();
  const isActive = (t: Tab) => (t.href === base ? pathname === base : pathname.startsWith(t.href));
  return (
    <div className="border-b border-line bg-paper">
      <div className="mx-auto max-w-shell px-6">
        {/* breadcrumb */}
        <div className="mono flex items-center gap-2 py-2 text-[10px] uppercase tracking-[0.05em] text-ink-4">
          <Link href="/" className="hover:text-ink">Главная</Link>
          <span className="text-line-3">/</span>
          <span className="text-ink">{crumb}</span>
        </div>
        {/* tabs + search */}
        <div className="flex flex-wrap items-center gap-x-1 gap-y-2 pb-0">
          <div className="flex flex-1 flex-wrap items-center gap-1">
            {tabs.map((t) => {
              const active = isActive(t);
              return (
                <Link
                  key={t.label}
                  href={t.href}
                  className={`-mb-px flex items-center gap-1.5 border-b-2 px-3.5 py-2.5 text-[12.5px] font-medium ${
                    active ? "border-ink text-ink" : "border-transparent text-ink-4 hover:text-ink"
                  }`}
                >
                  {t.dot && <span className={`h-1.5 w-1.5 ${dotCls[t.dot]}`} />}
                  {t.label}
                  {t.count && <span className="mono border border-line bg-paper-2 px-[5px] py-px text-[10px] text-ink-5">{t.count}</span>}
                </Link>
              );
            })}
          </div>
          <div className="mb-2 flex w-[300px] items-center gap-2 border border-line bg-paper-2 px-3 py-2">
            <span className="text-ink-4">⌕</span>
            <input
              value={query}
              onChange={onQuery ? (e) => onQuery(e.target.value) : undefined}
              className="min-w-0 flex-1 bg-transparent text-[12.5px] outline-none"
              placeholder={searchPlaceholder}
            />
            {onQuery && query ? <button onClick={() => onQuery("")} className="mono text-[11px] text-ink-4 hover:text-ink">✕</button> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Reusable left filter column for public sections */
export function FilterColumn({
  title,
  allLabel,
  allCount,
  groups,
}: {
  title: string;
  allLabel: string;
  allCount?: string;
  groups: { heading: string; options: { label: string; count?: string; checkbox?: boolean }[] }[];
}) {
  return (
    <aside className="min-h-[700px] w-[252px] flex-shrink-0 border-r border-line bg-paper px-3.5 py-4">
      <div className="mono mb-2 text-[10px] uppercase tracking-[0.1em] text-ink-4">{title}</div>
      <div className="mb-3 flex items-center gap-2 border border-line bg-paper-2 px-2.5 py-2">
        <span className="flex h-3.5 w-3.5 items-center justify-center bg-ink text-[10px] leading-none text-paper">✓</span>
        <span className="flex-1 text-[12.5px] font-semibold">{allLabel}</span>
        {allCount && <span className="mono text-[10px] text-ink-4">{allCount}</span>}
      </div>
      {groups.map((g) => (
        <div key={g.heading} className="mt-4">
          <div className="mono mb-1 text-[10px] uppercase tracking-[0.1em] text-ink-4">{g.heading}</div>
          {g.options.map((o) => (
            <div key={o.label} className="flex items-center gap-2 px-2 py-1.5 text-[12px]">
              {o.checkbox && <span className="h-3.5 w-3.5 border border-ink-3" />}
              <span className="flex-1 font-medium">{o.label}</span>
              {o.count && <span className="mono text-ink-4">{o.count}</span>}
            </div>
          ))}
        </div>
      ))}
    </aside>
  );
}
