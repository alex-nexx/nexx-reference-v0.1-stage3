"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS: { label: string; href: string; count?: string; dot?: "promo" | "lot"; match: (p: string) => boolean }[] = [
  { label: "Главная", href: "/catalog", match: (p) => p === "/catalog" },
  { label: "Акции и спецпредложения", href: "/catalog/promo", count: "28", dot: "promo", match: (p) => p.startsWith("/catalog/promo") },
  { label: "Лоты и тендеры", href: "/lots/mine", count: "4", dot: "lot", match: (p) => p.startsWith("/lots") },
  { label: "Новые поставщики", href: "/catalog/new", count: "12", match: (p) => p.startsWith("/catalog/new") },
  { label: "Избранное", href: "/catalog/favorites", count: "42", match: (p) => p.startsWith("/catalog/favorites") },
];

const dotCls = { promo: "bg-promo", lot: "bg-lot" } as const;

export function CatalogTabbar({ crumb }: { crumb?: string }) {
  const pathname = usePathname();
  return (
    <div className="border-b border-line bg-paper">
      <div className="mx-auto max-w-shell px-6">
        <div className="mono flex items-center gap-2 py-2 text-[10px] uppercase tracking-[0.05em] text-ink-4">
          <Link href="/" className="hover:text-ink">Главная</Link>
          <span className="text-line-3">/</span>
          <span className="text-ink">{crumb ?? "Каталог товаров"}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1 pb-0">
          {TABS.map((t) => {
            const active = t.match(pathname);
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
      </div>
    </div>
  );
}
