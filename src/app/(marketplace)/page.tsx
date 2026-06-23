"use client";
import { useState } from "react";
import Link from "next/link";
import { Badge, SectionHead } from "@/components/ui";
import { Ratings } from "@/components/ui/Ratings";
import { HomeTour } from "@/components/chrome/DashboardOnboarding";
import { SUPPLIERS, SUPPLIERS_BY_SLUG, GROUP_BY_SLUG, catName } from "@/lib/horeca";

type Mode = "guest" | "buyer" | "supplier" | "service" | "vendor";

const HERO: Record<Mode, { eb: string; h: string }> = {
  guest: { eb: "b2b рынок horeca · baltic · публичный каталог", h: "Найдите товар, услугу, поставщика или приложение для HoReCa" },
  buyer: { eb: "sunset beach cafe · buyer · ваш рынок", h: "С возвращением. Что закупаем сегодня?" },
  supplier: { eb: "mini bikini supply · supplier · ваш рынок", h: "С возвращением. Кому продаём сегодня?" },
  service: { eb: "iths · service provider · ваш рынок", h: "С возвращением. Какие запросы под вас?" },
  vendor: { eb: "nexx ecosystem · app vendor · ваш рынок", h: "С возвращением. Как растут ваши приложения?" },
};

// ---- demo products mapped onto the real HoReCa tree (group/subgroup/supplier) ----
type Prod = { name: string; sup: string; group: string; sub: string; price: string; unit: string; tag: "popular" | "new"; deal?: string; old?: string; promo?: { from: string; to: string; reason: string } };
const PRODS: Prod[] = [
  { name: "Говядина рибай dry-aged", sup: "senlejas", group: "meat", sub: "beef-fresh", price: "32.50", unit: "кг", tag: "popular" },
  { name: "Оливковое масло Extra Virgin 5л", sup: "sanitex", group: "grocery-dry", sub: "oils", price: "31.20", unit: "шт", tag: "popular", deal: "−15%", old: "36.70", promo: { from: "5 июля", to: "19 июля", reason: "акция импортёра · новая поставка" } },
  { name: "Лосось норвежский, свежий", sup: "salas-zivis", group: "fish-seafood", sub: "fresh-fish", price: "22.80", unit: "кг", tag: "popular" },
  { name: "Пармезан 18 мес", sup: "rpk", group: "dairy", sub: "cheese", price: "26.40", unit: "кг", tag: "popular" },
  { name: "Rioja Reserva 2019", sup: "amber", group: "wine", sub: "red-wine", price: "12.90", unit: "бут", tag: "popular" },
  { name: "Комбуча имбирь-лайм 0.33", sup: "rudys", group: "soft-drinks", sub: "functional-kombucha", price: "2.40", unit: "шт", tag: "new" },
  { name: "Крафт IPA Duna 0.44", sup: "duna-brewery", group: "beer-cider", sub: "beer-craft", price: "3.10", unit: "шт", tag: "new" },
  { name: "Спаржа зелёная, сезон", sup: "lietas-md", group: "vegetables-fruits", sub: "fresh-vegetables", price: "9.40", unit: "кг", tag: "new" },
  { name: "Кофе в зёрнах Specialty 1кг", sup: "reaton-food", group: "hot-drinks", sub: "coffee", price: "18.90", unit: "кг", tag: "new" },
  { name: "Нори для суши, премиум", sup: "cesars", group: "asian", sub: "sushi-ingredients", price: "14.20", unit: "уп", tag: "new" },
];

const supInitials = (name: string) => name.replace(/^(SIA|AS)\s+/i, "").slice(0, 2).toUpperCase();
const subSupplierCount = (groupSlug: string, subSlug: string) =>
  GROUP_BY_SLUG[groupSlug]?.subgroups.find((s) => s.slug === subSlug)?.suppliers.length ?? 0;

function ProdCard({ p }: { p: Prod }) {
  const sup = SUPPLIERS_BY_SLUG[p.sup];
  const group = GROUP_BY_SLUG[p.group];
  const others = Math.max(0, subSupplierCount(p.group, p.sub) - 1);
  const badge = p.deal ?? (p.tag === "new" ? "NEW" : "");
  return (
    <div className="group relative border border-line bg-paper pb-3 hover:border-ink">
      {badge && (
        <span className={`group/promo mono absolute right-0 top-0 z-[3] px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em] text-paper ${p.deal ? "bg-promo" : "bg-edge"}`}>
          {badge}
          {p.promo && (
            <span className="pointer-events-none absolute right-0 top-full z-[20] mt-1 hidden w-[190px] border border-line bg-paper p-2.5 text-left normal-case tracking-normal text-ink shadow-[0_8px_24px_rgba(10,10,12,0.16)] group-hover/promo:block">
              <span className="mono block text-[9px] uppercase tracking-[0.06em] text-neg">акция · {badge}</span>
              <span className="mono mt-1 block text-[10px] text-ink-4">{p.promo.from} — {p.promo.to}</span>
              <span className="mt-1.5 block text-[11px] leading-snug text-ink-3">{p.promo.reason}</span>
            </span>
          )}
        </span>
      )}
      <Link href="/catalog/product" className="flex h-[110px] items-center justify-center bg-paper-2"><span className="mono text-[9px] tracking-[0.1em] text-ink-5">PRODUCT</span></Link>
      <Link href="/catalog" className="mono mx-3.5 mb-1 mt-3 block w-fit text-[9px] uppercase tracking-[0.05em] text-edge hover:underline">{catName(group.name, "ru")}</Link>
      <Link href="/catalog/product" className="mx-3.5 mb-2 block min-h-[34px] text-[13px] font-semibold leading-tight hover:underline">{p.name}</Link>
      <div className="mono mx-3.5 mb-2.5 flex items-center gap-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">
        <span className="truncate">{sup.name}</span>
        {others > 0 && <span className="shrink-0 border border-line px-1 text-ink-5">+{others} пост.</span>}
      </div>
      <div className="mx-3.5 flex items-center justify-between">
        {p.old ? (
          <span className="flex items-baseline gap-1.5"><span className="mono text-[15px] font-semibold text-neg">€ {p.price}</span><span className="mono text-[11px] text-ink line-through decoration-neg">€ {p.old}</span></span>
        ) : (
          <span className="mono text-[15px] font-semibold">€ {p.price}<span className="text-[9px] text-ink-4">/{p.unit}</span></span>
        )}
        <span className="btn-fx flex h-7 w-7 items-center justify-center border border-line-2 text-[15px] group-hover:bg-ink group-hover:text-paper">+</span>
      </div>
    </div>
  );
}

function SupCard({ slug }: { slug: string }) {
  const s = SUPPLIERS_BY_SLUG[slug];
  const cats = s.categories.map((c) => catName(GROUP_BY_SLUG[c].name, "ru")).slice(0, 2).join(" · ");
  return (
    <Link href="/catalog/supplier" className="border border-line bg-paper p-4 hover:border-ink">
      <div className="flex items-center gap-2.5">
        <span className="mono flex h-10 w-10 items-center justify-center bg-pos-soft text-[12px] font-semibold text-pos">{supInitials(s.name)}</span>
        <div className="min-w-0">
          <div className="truncate text-[13px] font-semibold">{s.name}</div>
          <div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">tier {s.tier}{s.verified ? " · verified" : ""}</div>
        </div>
      </div>
      <div className="mono mt-3 border-t border-line pt-2.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">{cats || "—"}</div>
    </Link>
  );
}

type Tab = { id: string; label: string };
function GroupHead({ label, tabs, active, onPick, link }: { label: string; tabs: Tab[]; active: string; onPick: (id: string) => void; link: string }) {
  return (
    <div className="mb-3.5 flex items-end justify-between border-b border-line pb-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mono text-[10px] uppercase tracking-[0.12em] text-ink-4">{label}</span>
        <span className="text-ink-5">·</span>
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => onPick(t.id)}
            className={`btn-fx mono px-2 py-[3px] text-[10px] uppercase tracking-[0.06em] ${active === t.id ? "border border-ink bg-ink text-paper" : "border border-line text-ink-4 hover:border-ink"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <Link href={link} className="mono text-[10.5px] uppercase tracking-[0.06em] text-ink-4 hover:text-ink">Все →</Link>
    </div>
  );
}

// ---- services / app market demo data ----
const CONTRACTORS = [
  { l: "IT", n: "ITHS · AI Resto Architect", c: "IT · AI · POS", p: "от € 60/час", f: true },
  { l: "BA", n: "SIA BalticAccount", c: "Бухгалтерия", p: "от € 280/мес", f: false },
  { l: "IB", n: "SIA IT Baltic Hub", c: "IT и POS", p: "от € 60/час", f: false },
  { l: "MK", n: "SIA MakeMedia", c: "Маркетинг", p: "от € 450/мес", f: false },
];
const SERVICES = [
  { l: "AU", n: "IT-аудит инфраструктуры", prov: "ITHS", c: "IT · POS", p: "€ 3,500" },
  { l: "BK", n: "Бухгалтерское сопровождение", prov: "SIA BalticAccount", c: "Бухгалтерия", p: "от € 280/мес" },
  { l: "SM", n: "SMM-сопровождение 3 мес", prov: "SIA MakeMedia", c: "Маркетинг", p: "€ 1,800" },
  { l: "DS", n: "Редизайн меню и брендинг", prov: "SIA Vegstop", c: "Дизайн", p: "€ 2,400" },
];
const APPS = [
  { l: "R", n: "RestoAudit.ai", c: "Analytics · COG", d: "AI-контроль себестоимости. 99% точность.", p: "от € 49/мес" },
  { l: "C", n: "CalcBuilder", c: "Operations", d: "Калькуляции и тех-карты, маржа блюд.", p: "от € 29/мес" },
  { l: "P", n: "PriceWatcher", c: "Analytics", d: "Мониторинг цен поставщиков, алерты.", p: "от € 19/мес" },
];
const VENDORS = [
  { l: "IT", n: "ITHS", c: "интегратор · Baltics", a: "4 приложения" },
  { l: "NX", n: "NEXX Ecosystem", c: "платформа", a: "платформенные сервисы" },
  { l: "SY", n: "Syrve", c: "POS · back-office", a: "2 приложения" },
];

// ---- unified contextual search index ----
const SEARCH = [
  ...PRODS.map((p) => ({ name: p.name, meta: catName(GROUP_BY_SLUG[p.group].name, "ru"), right: `€ ${p.price}`, kind: "товар", href: "/catalog/product" })),
  ...SUPPLIERS.map((s) => ({ name: s.name, meta: "поставщик", right: s.categories[0] ? catName(GROUP_BY_SLUG[s.categories[0]].name, "ru") : "—", kind: "компания", href: "/catalog/supplier" })),
  ...CONTRACTORS.map((c) => ({ name: c.n, meta: "услуга · провайдер услуг", right: c.p, kind: "услуга", href: "/services/contractor" })),
  ...APPS.map((a) => ({ name: a.n, meta: "приложение", right: a.p, kind: "app", href: "/app-market/restoaudit" })),
];

export default function Home() {
  // Адаптивная главная по роли отложена в backlog (см. docs/dev/NEXX_UX_Backlog.md) —
  // пока единый guest-вид витрины. mode фиксирован.
  const [mode] = useState<Mode>("guest");
  const [q, setQ] = useState("");
  const [prodTab, setProdTab] = useState("popular");
  const [svcTab, setSvcTab] = useState("popular");
  const [appTab, setAppTab] = useState("apps");
  const hero = HERO[mode];

  const matches = q.trim().length >= 2 ? SEARCH.filter((x) => x.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 8) : [];

  const prodTitle = prodTab === "popular" ? "Популярные товары" : prodTab === "new" ? "Новинки каталога" : "Поставщики продукции";
  const svcTitle = svcTab === "providers" ? "Провайдеры услуг" : svcTab === "new" ? "Новые услуги" : "Популярные услуги";
  const appTitle = appTab === "apps" ? "Приложения для бизнеса" : "Вендоры приложений";

  return (
    <>
      <HomeTour />
      <div className="mx-auto max-w-shell px-6 py-6">
        <div className="mb-8 grid grid-cols-[1fr_400px] items-stretch gap-5">
          <div className="flex flex-col justify-between border border-line bg-paper-2 px-8 py-9">
            <div>
              <div className="mono mb-3.5 text-[10.5px] uppercase tracking-[0.12em] text-edge">{hero.eb}</div>
              <h1 className="max-w-[560px] text-[30px] font-medium leading-[1.15] tracking-[-0.028em]">{hero.h}</h1>
            </div>
            <div className="relative pt-7">
              <div className="flex border border-line-2 bg-paper">
                <div className="mono flex items-center gap-1.5 border-r border-line px-3.5 text-[13px] font-medium">Везде <span className="text-ink-4">⌄</span></div>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-[13px] outline-none"
                  placeholder="Например: говядина, бухгалтерия, SIA Reaton, RestoAudit…"
                />
                <Link href="/catalog" className="btn-fx flex items-center bg-ink px-6 text-[13px] font-semibold text-paper hover:bg-edge">Искать</Link>
              </div>
              {/* contextual search dropdown */}
              {matches.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-50 mt-1 border border-line bg-paper shadow-[0_8px_24px_rgba(10,10,12,0.16)]">
                  {matches.map((m, i) => (
                    <Link key={i} href={m.href} className="flex items-center gap-3 border-b border-line px-3.5 py-2.5 last:border-b-0 hover:bg-paper-2">
                      <span className="mono w-[64px] shrink-0 text-[8.5px] uppercase tracking-[0.06em] text-ink-5">{m.kind}</span>
                      <span className="flex-1 truncate text-[12.5px] font-medium">{m.name}</span>
                      <span className="mono shrink-0 text-[10px] uppercase tracking-[0.04em] text-ink-4">{m.meta}</span>
                      <span className="mono w-[72px] shrink-0 text-right text-[11px] font-semibold">{m.right}</span>
                    </Link>
                  ))}
                </div>
              )}
              <div className="mono mt-3 flex gap-1.5 text-[10.5px] uppercase tracking-[0.04em]">
                {([["Везде", "/catalog"], ["Товары", "/catalog"], ["Услуги", "/services"], ["Компании", "/companies"], ["App Market", "/app-market"]] as [string, string][]).map(([s, href], i) => (
                  <Link key={s} href={href} className={`btn-fx border px-2.5 py-1 ${i === 0 ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink-4 hover:border-ink"}`}>{s}</Link>
                ))}
              </div>
            </div>
          </div>
          <div className="flex">
            <Ratings fill />
          </div>
        </div>

        {/* ===== ТОВАРЫ ===== */}
        <GroupHead
          label="Каталог товаров"
          tabs={[{ id: "popular", label: "популярное" }, { id: "new", label: "новые" }, { id: "suppliers", label: "поставщики" }]}
          active={prodTab}
          onPick={setProdTab}
          link="/catalog"
        />
        <div className="mb-2 text-[18px] font-medium tracking-[-0.015em]">{prodTitle}</div>
        {prodTab === "suppliers" ? (
          <div className="mb-8 grid grid-cols-5 gap-3">
            {SUPPLIERS.filter((s) => s.verified).slice(0, 10).map((s) => <SupCard key={s.slug} slug={s.slug} />)}
          </div>
        ) : (
          <div className="mb-8 grid grid-cols-5 gap-3">
            {PRODS.filter((p) => p.tag === prodTab).map((p, i) => <ProdCard key={i} p={p} />)}
          </div>
        )}

        {/* ===== УСЛУГИ ===== */}
        <GroupHead
          label="Каталог услуг"
          tabs={[{ id: "popular", label: "популярное" }, { id: "new", label: "новые" }, { id: "providers", label: "провайдеры" }]}
          active={svcTab}
          onPick={setSvcTab}
          link="/services"
        />
        <div className="mb-2 text-[18px] font-medium tracking-[-0.015em]">{svcTitle}</div>
        {svcTab === "providers" ? (
          <div className="mb-8 grid grid-cols-4 gap-3">
            {CONTRACTORS.map((c, i) => (
              <Link key={i} href="/services/contractor" className={`relative border bg-paper p-4 hover:border-ink ${c.f ? "border-svc" : "border-line"}`}>
                {c.f ? <Badge tone="svc">featured</Badge> : null}
                <div className="mb-3.5 mt-2 flex gap-2.5">
                  <span className={`flex h-10 w-10 items-center justify-center text-[13px] font-semibold ${c.f ? "bg-svc text-paper" : "border border-line bg-paper-2"}`}>{c.l}</span>
                  <div><div className="text-[13.5px] font-semibold">{c.n}</div><div className="mono mt-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">{c.c}</div></div>
                </div>
                <div className="mono border-t border-line pt-3 text-[14px] font-semibold text-svc">{c.p}</div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mb-8 grid grid-cols-4 gap-3">
            {SERVICES.map((s, i) => (
              <Link key={i} href="/services/contractor" className="border border-line bg-paper p-4 hover:border-ink">
                <div className="mb-3 flex gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center border border-line bg-paper-2 text-[13px] font-semibold">{s.l}</span>
                  <div><div className="text-[13px] font-semibold leading-tight">{s.n}</div><div className="mono mt-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">{s.c}</div></div>
                </div>
                <div className="mono flex items-center justify-between border-t border-line pt-3 text-[11px] text-ink-4">
                  <span className="truncate">{s.prov}</span>
                  <span className="shrink-0 font-semibold text-svc">{s.p}</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* ===== APP MARKET ===== */}
        <GroupHead
          label="App Market"
          tabs={[{ id: "apps", label: "приложения" }, { id: "vendors", label: "вендоры" }]}
          active={appTab}
          onPick={setAppTab}
          link="/app-market"
        />
        <div className="mb-2 text-[18px] font-medium tracking-[-0.015em]">{appTitle}</div>
        {appTab === "apps" ? (
          <div className="mb-8 grid grid-cols-3 gap-3">
            {APPS.map((a, i) => (
              <Link key={i} href="/app-market/restoaudit" className="grid grid-cols-[44px_1fr_auto] items-center gap-3.5 border border-ai bg-ai-soft p-4 hover:border-ai">
                <span className="flex h-11 w-11 items-center justify-center bg-ai text-[16px] font-semibold text-paper">{a.l}</span>
                <div><div className="text-[13.5px] font-semibold">{a.n}</div><div className="mono my-1.5 text-[9px] uppercase tracking-[0.05em] text-ai">{a.c}</div><div className="text-[11.5px] leading-tight text-ink-3">{a.d}</div></div>
                <div className="mono whitespace-nowrap text-right text-[11px] text-ink-3">{a.p}</div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mb-8 grid grid-cols-3 gap-3">
            {VENDORS.map((v, i) => (
              <Link key={i} href="/app-market" className="flex items-center gap-3.5 border border-line bg-paper p-4 hover:border-ink">
                <span className="flex h-11 w-11 items-center justify-center bg-ai-soft text-[14px] font-semibold text-ai">{v.l}</span>
                <div className="min-w-0 flex-1"><div className="truncate text-[13.5px] font-semibold">{v.n}</div><div className="mono mt-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">{v.c}</div></div>
                <div className="mono shrink-0 text-right text-[10px] uppercase tracking-[0.04em] text-ai">{v.a}</div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-2 border-t-2 border-ink pt-5">
          <SectionHead eyebrow="площадка · новости" title="Новости NEXX" />
          {[["28 may 2026", "релиз", "NEXX App Market: запущены платные подписки и revenue share 80/20"], ["26 may 2026", "поставщики", "12 новых поставщиков · регион Литва расширен"], ["24 may 2026", "compliance", "PEPPOL станет обязательным с 2026 — проверьте Finance"], ["22 may 2026", "услуги", "Каталог услуг: добавлена категория «Дизайн и брендинг»"]].map(([d, t, title], i) => (
            <div key={i} className="flex items-baseline gap-[18px] border-b border-line py-3">
              <div className="flex min-w-[200px] items-center gap-2.5"><span className="mono text-[10.5px] text-ink-4">{d}</span><Badge>{t}</Badge></div>
              <div className="text-[13.5px] font-medium">{title}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
