"use client";
import { useState } from "react";
import { Badge, SectionHead } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { ItemGrid } from "@/components/chrome/ItemGrid";
import { SUPPLIERS, CATEGORY_TREE, GROUP_BY_SLUG, catName, suppliersForGroup, type Supplier } from "@/lib/horeca";
import Link from "next/link";

const N = String(SUPPLIERS.length);
const TABS = [
  { label: "Главная", href: "/companies" },
  { label: "Поставщики", href: "/companies/suppliers", count: N },
  { label: "Провайдеры услуг", href: "/companies/contractors", count: "620" },
  { label: "Партнёры", href: "/companies/partners", count: "24" },
  { label: "Подключённые", href: "/companies/connected", count: "38" },
  { label: "Рейтинги", href: "/companies/ratings" },
];

// Sidebar categories from the real tree (groups that actually have suppliers).
const CATS: AccCat[] = CATEGORY_TREE
  .filter((g) => suppliersForGroup(g.slug).length > 0)
  .map((g) => ({ label: catName(g.name, "ru"), count: String(suppliersForGroup(g.slug).length) }));
const FILTERS: AccFilter[] = [
  { heading: "Регион", options: ["Латвия", "Литва", "Эстония"] },
  { heading: "Статус", options: ["Verified", "Tier 1", "Не подтверждённые"] },
  { heading: "Интеграция", options: ["EDI Edisoft", "EDI Telema", "ERP Navision", "ERP 1C", "ERP Horizon"] },
];

const supInitials = (name: string) => name.replace(/^(SIA|AS)\s+/i, "").slice(0, 2).toUpperCase();
const supCats = (s: Supplier) => s.categories.map((c) => catName(GROUP_BY_SLUG[c].name, "ru")).slice(0, 2).join(" · ") || "—";
const supTag = (s: Supplier): { tone: "pos" | "warn"; label: string } => (s.verified ? { tone: "pos", label: "verified" } : { tone: "warn", label: "не подтв." });

// verified + tier-1 first, then by name
const SORTED = [...SUPPLIERS].sort((a, b) => Number(b.verified) - Number(a.verified) || a.tier - b.tier || a.name.localeCompare(b.name, "ru"));

function card(s: Supplier) {
  const t = supTag(s);
  return (
    <Link href="/catalog/supplier" className="flex flex-col border border-line bg-paper p-4 hover:border-ink">
      <div className="flex items-center gap-3">
        <span className="mono flex h-10 w-10 items-center justify-center bg-pos-soft text-[12px] font-semibold text-pos">{supInitials(s.name)}</span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold">{s.name}</div>
          <div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{s.legalCity ?? "—"} · tier {s.tier}</div>
        </div>
        <Badge tone={t.tone}>{t.label}</Badge>
      </div>
      <div className="mono mt-3 truncate border-t border-line pt-2.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">{supCats(s)}</div>
      <div className="mono mt-1.5 flex flex-wrap gap-x-2 text-[9px] uppercase tracking-[0.04em] text-ink-5">
        {s.edi.length > 0 && <span>EDI {s.edi.join("·")}</span>}
        {s.erp && <span>ERP {s.erp}</span>}
      </div>
    </Link>
  );
}
function row(s: Supplier) {
  const t = supTag(s);
  return (
    <Link href="/catalog/supplier" className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 hover:bg-paper-2">
      <span className="mono flex h-8 w-8 items-center justify-center bg-pos-soft text-[11px] font-semibold text-pos">{supInitials(s.name)}</span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-semibold">{s.name}</div>
        <div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{supCats(s)} · {s.legalCity ?? "—"}</div>
      </div>
      <span className="mono text-[9px] uppercase tracking-[0.04em] text-ink-5">{s.erp ? `ERP ${s.erp}` : ""}</span>
      <Badge tone={t.tone}>{t.label}</Badge>
    </Link>
  );
}

export default function Page() {
  const [q, setQ] = useState("");
  const ql = q.trim().toLowerCase();
  const items = SORTED.filter((s) => !ql || s.name.toLowerCase().includes(ql) || (s.regNumber ?? "").includes(ql) || supCats(s).toLowerCase().includes(ql) || (s.legalCity ?? "").toLowerCase().includes(ql));
  return (
    <>
      <HintBar ctx="База компаний · Поставщики" url="nexx.business/companies/suppliers" right={`${N} поставщиков`} />
      <SectionHeader crumb="База компаний" base="/companies" tabs={TABS} searchPlaceholder="Поиск по компаниям…" query={q} onQuery={setQ} />
      <div className="mx-auto flex max-w-shell">
        <AccordionSidebar allLabel="Поставщики" allCount={N} cats={CATS} filters={FILTERS} />
        <div className="min-w-0 flex-1 px-6 py-6">
          <SectionHead eyebrow="каталог компаний · реальные данные HoReCa" title={ql ? `Поставщики · ${items.length}` : `Поставщики · ${N}`} />
          {items.length > 0 ? (
            <ItemGrid items={items} total={N} cols={2} pages={3} renderCard={(s, i) => <div key={i}>{card(s)}</div>} renderRow={(s, i) => <div key={i}>{row(s)}</div>} />
          ) : (
            <div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">ничего не найдено по запросу «{q}»</div>
          )}
        </div>
      </div>
    </>
  );
}
