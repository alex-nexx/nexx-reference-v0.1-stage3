"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { label: "Профиль", href: "/app/settings/profile" },
  { label: "Команда", href: "/app/settings/team" },
  { label: "Интеграции", href: "/app/settings/integrations" },
  { label: "Биллинг", href: "/app/settings/billing" },
  { label: "E-Agreements", href: "/app/settings/agreements" },
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div>
      <div className="border-b border-line bg-paper px-6">
        <div className="mono pt-3 text-[10px] uppercase tracking-[0.08em] text-ink-4">Настройки компании</div>
        <div className="flex flex-wrap items-center gap-1">
          {TABS.map((t) => {
            const active = pathname === t.href;
            return (
              <Link key={t.href} href={t.href} className={`-mb-px border-b-2 px-3.5 py-2.5 text-[12.5px] font-medium ${active ? "border-ink text-ink" : "border-transparent text-ink-4 hover:text-ink"}`}>
                {t.label}
              </Link>
            );
          })}
        </div>
      </div>
      {children}
    </div>
  );
}
