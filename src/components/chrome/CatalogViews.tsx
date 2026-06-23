"use client";
import { useEffect, useState } from "react";
import { useTabs, type CardMeta } from "./CatalogTabs";
import { CatalogSidebar, type Pick } from "./CatalogSidebar";
import { Badge, Button, SectionHead, StatusTag } from "@/components/ui";
import { ConnectButton, ConnectModal, type ConnectConfig } from "./ConnectButton";
import { useMode, MODE_BY_ID } from "./ModeContext";
import { useCart } from "./CartContext";
import { CATEGORY_TREE, GROUP_BY_SLUG, SUPPLIERS_BY_SLUG, catName, suppliersForSubgroup, suppliersForGroup, SUPPLIERS as HORECA_SUPPLIERS } from "@/lib/horeca";

type Prod = { sup: string; name: string; price: string; badge?: string; tone?: "promo" | "edge" | "lot"; others?: number; group: string; sub?: string; old?: string; promo?: { from: string; to: string; reason: string } };

// Group/subgroup labels align with the real HoReCa tree (catName ru) so the
// sidebar's group/subgroup picks filter the product list correctly.
const G_MEAT = "Мясо и мясопродукты", G_FISH = "Рыба и морепродукты", G_VEG = "Фрукты и овощи", G_MILK = "Молочные продукты", G_DRINK = "Безалкогольные напитки", G_GROC = "Бакалея и сухие продукты", G_WINE = "Вино", G_SPIRIT = "Крепкий алкоголь", G_BEER = "Пиво, сидр, крафт";
const S_BEEF = "Говядина свежая / охлаждённая", S_PORK = "Свинина", S_POULTRY = "Птица", S_FISH = "Свежая рыба", S_FRESHVEG = "Свежие овощи", S_FRUIT = "Свежие фрукты", S_GREENS = "Зелень и салаты", S_CHEESE = "Сыры", S_MILK = "Молоко, сливки, кефир", S_BUTTER = "Масло, маргарин";

const POOL: Prod[] = [
  // Мясо · Говядина
  { sup: "SIA RODANS", name: "Говядина рибай", price: "€ 26.86", group: G_MEAT, sub: S_BEEF, others: 4 },
  { sup: "SIA RODANS", name: "Говядина вырезка", price: "€ 31.40", group: G_MEAT, sub: S_BEEF, others: 2 },
  { sup: "SIA RODANS", name: "Телятина оссобуко", price: "€ 19.60", badge: "NEW", tone: "edge", group: G_MEAT, sub: S_BEEF },
  { sup: "SIA Vitulus", name: "Говядина фарш 80/20", price: "€ 9.20", group: G_MEAT, sub: S_BEEF },
  { sup: "SIA RODANS", name: "Стейк Нью-Йорк", price: "€ 28.90", group: G_MEAT, sub: S_BEEF },
  // Мясо · Свинина
  { sup: "SIA REATON FOOD", name: "Свинина филейная", price: "€ 7.60", group: G_MEAT, sub: S_PORK },
  { sup: "SIA REATON FOOD", name: "Свиная корейка", price: "€ 6.40", old: "€ 7.30", badge: "−12%", tone: "promo", group: G_MEAT, sub: S_PORK, promo: { from: "10 июля", to: "20 июля", reason: "распродажа партии перед поставкой" } },
  { sup: "SIA Vitulus", name: "Бекон фермерский", price: "€ 11.80", group: G_MEAT, sub: S_PORK, others: 2 },
  { sup: "SIA RODANS", name: "Свиные рёбра BBQ", price: "€ 8.90", group: G_MEAT, sub: S_PORK },
  // Мясо · Птица
  { sup: "SIA REATON FOOD", name: "Курица филе охлаждённое", price: "€ 7.18", old: "€ 9.20", badge: "−22%", tone: "promo", others: 3, group: G_MEAT, sub: S_POULTRY, promo: { from: "1 июля", to: "14 июля", reason: "акция поставщика · большой объём на складе" } },
  { sup: "SIA REATON FOOD", name: "Утиная грудка магре", price: "€ 21.50", badge: "NEW", tone: "edge", group: G_MEAT, sub: S_POULTRY },
  { sup: "SIA REATON FOOD", name: "Индейка филе", price: "€ 12.30", group: G_MEAT, sub: S_POULTRY },
  { sup: "SIA SANITEX", name: "Куриные крылья", price: "€ 4.90", group: G_MEAT, sub: S_POULTRY },
  // Рыба и морепродукты · Свежая рыба
  { sup: "SIA SALAS ZIVIS", name: "Лосось норвежский", price: "€ 18.84", badge: "NEW", tone: "edge", group: G_FISH, sub: S_FISH },
  { sup: "SIA SALAS ZIVIS", name: "Гребешок Saint-Jacques", price: "€ 38.40", group: G_FISH, sub: S_FISH },
  { sup: "SIA SALAS ZIVIS", name: "Креветки тигровые", price: "€ 23.00", others: 2, group: G_FISH, sub: S_FISH },
  { sup: "SIA SALAS ZIVIS", name: "Тунец стейк", price: "€ 27.20", group: G_FISH, sub: S_FISH },
  { sup: "SIA SALAS ZIVIS", name: "Дорадо свежая", price: "€ 14.60", group: G_FISH, sub: S_FISH },
  // Фрукты и овощи · Свежие овощи
  { sup: "SIA PRIKE LATVIA", name: "Томаты черри", price: "€ 4.20", old: "€ 4.95", badge: "−15%", tone: "promo", group: G_VEG, sub: S_FRESHVEG, promo: { from: "5 июля", to: "12 июля", reason: "сезонная скидка · пик урожая" } },
  { sup: "SIA PRIKE LATVIA", name: "Спаржа зелёная сезон", price: "€ 7.77", old: "€ 9.14", badge: "−15%", tone: "promo", group: G_VEG, sub: S_FRESHVEG, promo: { from: "5 июля", to: "19 июля", reason: "сезонное предложение" } },
  { sup: "SIA Take Seguna", name: "Картофель беби", price: "€ 1.40", group: G_VEG, sub: S_FRESHVEG },
  { sup: "SIA PRIKE LATVIA", name: "Перец болгарский", price: "€ 3.10", group: G_VEG, sub: S_FRESHVEG },
  // Фрукты и овощи · Свежие фрукты
  { sup: "SIA PRIKE LATVIA", name: "Авокадо Hass", price: "€ 2.80", group: G_VEG, sub: S_FRUIT },
  { sup: "SIA PRIKE LATVIA", name: "Лимоны", price: "€ 2.10", group: G_VEG, sub: S_FRUIT },
  { sup: "SIA PRIKE LATVIA", name: "Манго спелое", price: "€ 3.60", others: 2, group: G_VEG, sub: S_FRUIT },
  // Фрукты и овощи · Зелень и салаты
  { sup: "SIA PRIKE LATVIA", name: "Базилик свежий", price: "€ 1.90", group: G_VEG, sub: S_GREENS },
  { sup: "SIA Take Seguna", name: "Руккола", price: "€ 2.40", group: G_VEG, sub: S_GREENS },
  // Молочные · Сыры
  { sup: "AS RĪGAS PIENA", name: "Сыр пармезан 18 мес", price: "€ 28.26", group: G_MILK, sub: S_CHEESE },
  { sup: "AS RĪGAS PIENA", name: "Буррата 125г", price: "€ 3.80", badge: "NEW", tone: "edge", group: G_MILK, sub: S_CHEESE },
  { sup: "AS RĪGAS PIENA", name: "Моцарелла фиор ди латте", price: "€ 5.20", group: G_MILK, sub: S_CHEESE },
  // Молочные · Молоко, сливки, кефир
  { sup: "AS RĪGAS PIENA", name: "Сливки 33% 1л", price: "€ 4.10", group: G_MILK, sub: S_MILK },
  { sup: "AS RĪGAS PIENA", name: "Молоко 3.2% 1л", price: "€ 1.20", group: G_MILK, sub: S_MILK },
  // Молочные · Масло, маргарин
  { sup: "AS RĪGAS PIENA", name: "Масло сливочное 82%", price: "€ 7.40", group: G_MILK, sub: S_BUTTER },
  // Безалкогольные напитки
  { sup: "SIA Helsfud", name: "Кола крафт 0.33", price: "€ 1.30", group: G_DRINK },
  { sup: "SIA Helsfud", name: "Тоник премиум 0.2", price: "€ 1.10", group: G_DRINK },
  { sup: "SIA Helsfud", name: "Сок апельсин 1л", price: "€ 3.40", group: G_DRINK },
  { sup: "SIA Helsfud", name: "Вода газ 0.5", price: "€ 0.60", group: G_DRINK },
  { sup: "SIA Helsfud", name: "Комбуча крафт 0.33", price: "€ 2.40", badge: "NEW", tone: "edge", group: G_DRINK },
  // Бакалея и сухие продукты
  { sup: "SIA SANITEX", name: "Мука пшеничная 25кг", price: "€ 12.07", group: G_GROC },
  { sup: "SIA AMBER", name: "Оливковое масло 5л", price: "€ 25.79", others: 2, group: G_GROC },
  { sup: "SIA Gemoss", name: "Паста орзо 5кг", price: "€ 9.80", group: G_GROC },
  { sup: "SIA SANITEX", name: "Рис арборио 5кг", price: "€ 11.20", group: G_GROC },
  { sup: "SIA AMBER", name: "Трюфельное масло 250мл", price: "€ 14.90", badge: "NEW", tone: "edge", group: G_GROC },
  // Вино
  { sup: "SIA vinoga.lv", name: "Просекко DOCG 0.75", price: "€ 11.20", others: 2, group: G_WINE, sub: "Игристое, шампанское, просекко" },
  { sup: "SIA vinoga.lv", name: "Кьянти Classico 0.75", price: "€ 13.50", group: G_WINE, sub: "Красное вино" },
  // Крепкий алкоголь
  { sup: "SIA STANBEV INT.", name: "Виски Bourbon Special", price: "€ 23.55", badge: "SPONSORED", tone: "edge", group: G_SPIRIT },
  { sup: "SIA STANBEV INT.", name: "Джин крафтовый 0.7", price: "€ 19.80", group: G_SPIRIT },
  // Пиво, сидр, крафт · Крафтовое пиво
  { sup: "SIA Rudys Brewing", name: "Лагер крафт 0.5", price: "€ 1.80", group: G_BEER, sub: "Крафтовое пиво" },
  { sup: "SIA Rudys Brewing", name: "IPA сезонный 0.5", price: "€ 2.40", badge: "NEW", tone: "edge", group: G_BEER, sub: "Крафтовое пиво" },
];

const badgeBg = { promo: "bg-promo", edge: "bg-edge", lot: "bg-lot" } as const;
const PAGE_SIZES = [20, 40, 60];
const PS_KEY = "nexx_catalog_pagesize";

function Pagination({ page, pages, total, pageSize, start, end, onPage, onSize }: { page: number; pages: number; total: number; pageSize: number; start: number; end: number; onPage: (n: number) => void; onSize: (n: number) => void }) {
  return (
    <div className="relative mt-6 flex min-h-[34px] items-center">
      <div className="mono hidden text-[10px] uppercase tracking-[0.05em] text-ink-4 md:block">{start}–{end} из {total}</div>
      <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1">
        <button onClick={() => onPage(Math.max(1, page - 1))} className="mono border border-line px-2.5 py-1.5 text-[11px] text-ink-4 hover:border-ink">←</button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button key={n} onClick={() => onPage(n)} className={`mono border px-3 py-1.5 text-[11px] ${n === page ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>{n}</button>
        ))}
        <button onClick={() => onPage(Math.min(pages, page + 1))} className="mono border border-line px-2.5 py-1.5 text-[11px] text-ink-4 hover:border-ink">→</button>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <span className="mono hidden text-[10px] uppercase tracking-[0.05em] text-ink-4 sm:inline">на странице</span>
        <div className="flex border border-line">
          {PAGE_SIZES.map((s) => (
            <button key={s} onClick={() => onSize(s)} className={`mono border-l border-line px-2.5 py-1.5 text-[11px] first:border-l-0 ${s === pageSize ? "bg-ink text-paper" : "text-ink-4 hover:border-ink hover:text-ink"}`}>{s}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Grid({ products, onProduct }: { products: Prod[]; onProduct: (p: Prod) => void }) {
  const { openCategory, openCardBackground, setAnalogOf, setQuery, goSection, section } = useTabs();
  const { add } = useCart();
  const [ctx, setCtx] = useState<{ x: number; y: number; p: Prod } | null>(null);
  const [view, setView] = useState<"cards" | "list">("cards");
  const [pageSize, setPageSize] = useState(20);
  const [page, setPage] = useState(1);
  useEffect(() => {
    const saved = typeof window !== "undefined" ? Number(window.sessionStorage.getItem(PS_KEY)) : 0;
    if (saved && PAGE_SIZES.includes(saved)) setPageSize(saved);
  }, []);
  const setSize = (n: number) => { setPageSize(n); setPage(1); if (typeof window !== "undefined") window.sessionStorage.setItem(PS_KEY, String(n)); };
  const total = products.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const cur = Math.min(page, pages);
  const startIdx = (cur - 1) * pageSize;
  const slice = products.slice(startIdx, startIdx + pageSize);
  return (
    <div>
      <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
        <span className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">{total} товаров · стр. {cur}/{pages}</span>
        <div className="flex border border-line">
          <button onClick={() => setView("cards")} className={`px-2.5 py-1 text-[13px] ${view === "cards" ? "bg-ink text-paper" : "text-ink-4"}`}>▦</button>
          <button onClick={() => setView("list")} className={`border-l border-line px-2.5 py-1 text-[13px] ${view === "list" ? "bg-ink text-paper" : "text-ink-4"}`}>☰</button>
        </div>
      </div>
      {view === "cards" ? (
        <div className="grid grid-cols-4 gap-3">
          {slice.map((p, i) => (
            <button key={startIdx + i} onClick={() => onProduct(p)} onContextMenu={(e) => { e.preventDefault(); setCtx({ x: e.clientX, y: e.clientY, p }); }} className="relative block border border-line bg-paper pb-3 text-left hover:border-ink">
              {p.badge && (
                <span className={`group/promo mono absolute right-0 top-0 z-[3] px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em] text-paper ${badgeBg[p.tone ?? "promo"]}`}>
                  {p.badge}
                  {p.promo && (
                    <span className="pointer-events-none absolute right-0 top-full z-[20] mt-1 hidden w-[190px] border border-line bg-paper p-2.5 text-left normal-case tracking-normal text-ink shadow-[0_8px_24px_rgba(10,10,12,0.16)] group-hover/promo:block">
                      <span className="mono block text-[9px] uppercase tracking-[0.06em] text-neg">акция · {p.badge}</span>
                      <span className="mono mt-1 block text-[10px] text-ink-4">{p.promo.from} — {p.promo.to}</span>
                      <span className="mt-1.5 block text-[11px] leading-snug text-ink-3">{p.promo.reason}</span>
                    </span>
                  )}
                </span>
              )}
              <div className="flex h-[120px] items-center justify-center bg-paper-2"><span className="mono text-[9px] tracking-[0.1em] text-ink-5">PRODUCT</span></div>
              <span onClick={(e) => { e.stopPropagation(); openCategory({ group: p.group }); }} className="mono mx-3.5 mb-1 mt-3 block w-fit cursor-pointer text-[9px] uppercase tracking-[0.05em] text-edge hover:underline">{p.group}</span>
              <div className="mx-3.5 mb-2 min-h-[34px] text-[13px] font-semibold leading-tight">{p.name}</div>
              <div className="mono mx-3.5 mb-2.5 flex items-center gap-1 text-[9px] uppercase tracking-[0.05em] text-ink-4"><span className="truncate">{p.sup}</span>{p.others ? <span className="shrink-0 text-edge">+{p.others} пост.</span> : null}</div>
              <div className="mx-3.5 flex items-center justify-between">
                {p.old ? (
                  <span className="flex items-baseline gap-1.5"><span className="mono text-[15px] font-semibold text-neg">{p.price}</span><span className="mono text-[11px] text-ink line-through decoration-neg">{p.old}</span></span>
                ) : (
                  <span className="mono text-[15px] font-semibold">{p.price}<span className="text-[9px] text-ink-4">/кг</span></span>
                )}
                <span onClick={(e) => { e.stopPropagation(); add({ name: p.name, sup: p.sup, price: p.price }); }} className="flex h-7 w-7 cursor-pointer items-center justify-center border border-line-2 text-[15px] hover:border-ink hover:bg-ink hover:text-paper" title="В корзину">+</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="border border-line bg-paper">
          {slice.map((p, i) => (
            <button key={startIdx + i} onClick={() => onProduct(p)} onContextMenu={(e) => { e.preventDefault(); setCtx({ x: e.clientX, y: e.clientY, p }); }} className="flex w-full items-center gap-4 border-b border-line px-4 py-3 text-left last:border-b-0 hover:bg-paper-2">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center bg-paper-2"><span className="mono text-[8px] text-ink-5">IMG</span></div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold">{p.name}</div>
                <div className="mono mt-0.5 flex items-center gap-1.5 text-[9px] uppercase tracking-[0.05em] text-ink-4"><span onClick={(e) => { e.stopPropagation(); openCategory({ group: p.group }); }} className="cursor-pointer text-edge hover:underline">{p.group}</span><span className="text-line-3">·</span><span>{p.sup}</span>{p.others ? <span className="text-edge">+{p.others} пост.</span> : null}</div>
              </div>
              {p.badge && <span className={`badge-fx mono px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em] text-paper ${badgeBg[p.tone ?? "promo"]}`}>{p.badge}</span>}
              {p.old ? (
                <span className="flex w-28 items-baseline justify-end gap-1.5"><span className="mono text-[14px] font-semibold text-neg">{p.price}</span><span className="mono text-[10px] text-ink line-through decoration-neg">{p.old}</span></span>
              ) : (
                <span className="mono w-24 text-right text-[14px] font-semibold">{p.price}<span className="text-[9px] text-ink-4">/кг</span></span>
              )}
            </button>
          ))}
        </div>
      )}
      <Pagination page={cur} pages={pages} total={total} pageSize={pageSize} start={total ? startIdx + 1 : 0} end={Math.min(startIdx + pageSize, total)} onPage={setPage} onSize={setSize} />

      {/* контекстное меню по правому клику на товаре */}
      {ctx && (
        <>
          <div className="fixed inset-0 z-[90]" onClick={() => setCtx(null)} onContextMenu={(e) => { e.preventDefault(); setCtx(null); }} />
          <div style={{ left: ctx.x, top: ctx.y }} className="fixed z-[100] w-[230px] border border-line bg-paper py-1 shadow-[0_8px_24px_rgba(10,10,12,0.18)]">
            <div className="mono truncate border-b border-line px-3 py-1.5 text-[9px] uppercase tracking-[0.06em] text-ink-4">{ctx.p.name}</div>
            <button onClick={() => { openCardBackground({ kind: "product", label: ctx.p.name, parent: section, meta: { group: ctx.p.group, sub: ctx.p.sub, sup: ctx.p.sup, price: ctx.p.price } }); setCtx(null); }} className="block w-full px-3 py-2 text-left text-[12.5px] hover:bg-paper-2">Открыть в табе <span className="mono text-[9px] text-ink-4">(фоном)</span></button>
            <button onClick={() => { setQuery(""); setAnalogOf({ name: ctx.p.name, group: ctx.p.group }); goSection("list"); setCtx(null); }} className="block w-full px-3 py-2 text-left text-[12.5px] hover:bg-paper-2"><span className="text-ai">◈</span> Поиск аналогов</button>
          </div>
        </>
      )}
    </div>
  );
}

// ---- views ----
function ListView({ open, filter, onCrumb, onReset }: { open: (p: Prod) => void; filter: CardMeta | null; onCrumb: (m: CardMeta | null) => void; onReset: () => void }) {
  const { goSection, query, setQuery, analogOf, setAnalogOf } = useTabs();

  // режим «поиск аналогов» (из контекстного меню товара) — приоритетнее всего
  if (analogOf) {
    const results = POOL.filter((p) => p.group === analogOf.group && p.name !== analogOf.name);
    return (
      <>
        <div className="mb-3.5 flex items-center justify-between border-b border-line pb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="text-[18px] font-medium tracking-[-0.015em]">Аналоги · {results.length}</span>
            <button onClick={() => setAnalogOf(null)} title="Сбросить" style={{ borderRadius: 9999 }} className="flex h-6 w-6 items-center justify-center border border-line text-[11px] text-ink-4 transition hover:border-ink hover:text-ink active:translate-y-px">✕</button>
          </div>
          <span className="mono text-[10px] uppercase tracking-[0.05em] text-ink-4">{analogOf.name}</span>
        </div>
        <div className="mono mb-4 border-l-2 border-ai pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">◈ умный подбор аналогов — в разработке · пока показаны товары категории «{analogOf.group}»</div>
        {results.length > 0 ? (
          <Grid products={results} onProduct={open} />
        ) : (
          <div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">аналоги не найдены</div>
        )}
      </>
    );
  }

  // free-text search (из строки навигации каталога) — приоритетнее категорийного фильтра
  const q = query.trim().toLowerCase();
  if (q) {
    const results = POOL.filter((p) => p.name.toLowerCase().includes(q) || p.sup.toLowerCase().includes(q) || p.group.toLowerCase().includes(q) || (p.sub?.toLowerCase().includes(q) ?? false));
    return (
      <>
        <div className="mb-3.5 flex items-center justify-between border-b border-line pb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="text-[18px] font-medium tracking-[-0.015em]">Результаты поиска · {results.length}</span>
            <button onClick={() => setQuery("")} title="Сбросить поиск" style={{ borderRadius: 9999 }} className="flex h-6 w-6 items-center justify-center border border-line text-[11px] text-ink-4 transition hover:border-ink hover:text-ink active:translate-y-px">✕</button>
          </div>
          <span className="mono text-[10px] uppercase tracking-[0.05em] text-ink-4">«{query}» · товары</span>
        </div>
        {results.length > 0 ? (
          <Grid products={results} onProduct={open} />
        ) : (
          <div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">ничего не найдено по запросу «{query}» · попробуйте другое слово</div>
        )}
      </>
    );
  }

  const active = !!filter && !!(filter.group || filter.sub || filter.filterLabel);

  if (!active) {
    return (
      <>
        <SectionHead eyebrow="каталог товаров · все категории" title="Товары · 340" />
        <div className="mb-4 grid grid-cols-2 gap-3">
          <button onClick={() => goSection("promo")} className="group flex items-center gap-3 border border-line bg-promo-soft px-4 py-3 text-left hover:border-promo">
            <span className="h-2 w-2 flex-shrink-0 bg-promo" />
            <div className="flex-1"><div className="text-[13px] font-semibold">Акции в каталоге · 28</div><div className="mono text-[10px] uppercase tracking-[0.05em] text-ink-4">скидки и спецпредложения от поставщиков</div></div>
            <span className="mono text-[11px] text-promo group-hover:underline">все акции →</span>
          </button>
          <button onClick={() => goSection("lots")} className="group flex items-center gap-3 border border-line bg-lot-soft px-4 py-3 text-left hover:border-lot">
            <span className="h-2 w-2 flex-shrink-0 bg-lot" />
            <div className="flex-1"><div className="text-[13px] font-semibold">Лоты · Group Buy · 4</div><div className="mono text-[10px] uppercase tracking-[0.05em] text-ink-4">совместные закупки · цена ниже от объёма</div></div>
            <span className="mono text-[11px] text-lot group-hover:underline">все лоты →</span>
          </button>
        </div>
        <Grid products={POOL} onProduct={open} />
      </>
    );
  }

  const items = filterPool(filter);
  const isRule = !!filter.filterLabel && !filter.group;
  return (
    <>
      {/* clickable breadcrumb */}
      <div className="mono mb-3 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.05em] text-ink-4">
        <button onClick={() => onCrumb(null)} className="hover:text-edge hover:underline">Каталог товаров</button>
        {filter.group && (<><span className="text-line-3">›</span><button onClick={() => onCrumb({ group: filter.group })} className={`hover:text-edge hover:underline ${filter.sub ? "" : "text-ink"}`}>{filter.group}</button></>)}
        {filter.sub && (<><span className="text-line-3">›</span><button onClick={() => onCrumb({ group: filter.group, sub: filter.sub })} className="text-ink hover:underline">{filter.sub}</button></>)}
        {isRule && (<><span className="text-line-3">›</span><span className="border border-edge bg-edge-soft px-2 py-0.5 text-edge">{filter.filterLabel}</span></>)}
      </div>
      {/* title with round reset */}
      <div className="mb-3.5 flex items-center justify-between border-b border-line pb-2.5">
        <div className="flex items-center gap-2.5">
          <span className="text-[18px] font-medium tracking-[-0.015em]">Товары · {items.length}</span>
          <button onClick={onReset} title="Сбросить фильтр" style={{ borderRadius: 9999 }} className="flex h-6 w-6 items-center justify-center border border-line text-[11px] text-ink-4 transition hover:border-ink hover:text-ink active:translate-y-px">✕</button>
        </div>
        <span className="mono text-[10px] uppercase tracking-[0.05em] text-ink-4">{filter.sub ?? filter.group ?? filter.filterLabel}</span>
      </div>
      {items.length > 0 ? (
        <Grid products={items} onProduct={open} />
      ) : (
        <div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">в этой категории пока нет товаров на платформе</div>
      )}
    </>
  );
}
function PromoView({ open }: { open: (p: Prod) => void }) {
  return (<><SectionHead eyebrow="спецпредложения · скидки" title="Акции и спецпредложения · 28" /><Grid products={POOL.filter((p) => p.tone === "promo")} onProduct={open} /></>);
}
function NewView({ open }: { open: (p: Prod) => void }) {
  return (<><SectionHead eyebrow="новинки каталога · 30 дней" title="Новинки · 12" /><Grid products={POOL.filter((p) => p.badge === "NEW")} onProduct={open} /></>);
}
function FavView({ open }: { open: (p: Prod) => void }) {
  return (<><SectionHead eyebrow="сохранённые позиции" title="Избранное · 42" /><Grid products={POOL.slice(0, 14)} onProduct={open} /></>);
}
// ---- lots: group buy (sell = supplier offers, buy = buyer requests) ----
type Lot = { id: string; kind: "sell" | "buy"; mine?: boolean; title: string; party: string; price: string; old?: string; save: string; unit: string; done: number; target: number; progLabel: string; pct: number; status: "active" | "soon" | "closed"; min: string; left: string; participants: number; spec: [string, string][]; desc: string };
const LOTS: Lot[] = [
  { id: "pork-1t", kind: "sell", mine: true, title: "Свинина филейная · 1 тонна", party: "UAB Kaunas Mesa", price: "€ 4.80", old: "€ 6.20", save: "−22%", unit: "кг", done: 680, target: 1000, progLabel: "680 / 1000 кг", pct: 68, status: "soon", min: "20 кг", left: "18ч 24м", participants: 7,
    spec: [["Тип", "филейная часть"], ["Происхождение", "Литва · Каунас"], ["Категория", "охлаждённая"], ["Упаковка", "вакуум 5–10 кг"], ["Срок годности", "12 дней при +2°C"], ["Сертификаты", "EU Quality"]],
    desc: "Совместная закупка тонны охлаждённой свинины филейной части по оптовой цене −22%. Минимальная партия участника — 20 кг. Лот закрывается при наборе тонны или по истечении срока сбора." },
  { id: "salmon-240", kind: "sell", title: "Лосось норвежский · 240 кг", party: "SIA Salas Zivis", price: "€ 21.40", old: "€ 22.80", save: "−6%", unit: "кг", done: 100, target: 240, progLabel: "100 / 240 кг", pct: 42, status: "active", min: "10 кг", left: "2 дня", participants: 5,
    spec: [["Тип", "филе на коже"], ["Происхождение", "Норвегия"], ["Категория", "охлаждённый"], ["Упаковка", "вакуум 2–4 кг"], ["Срок годности", "8 дней +2°C"], ["Сертификаты", "ASC"]],
    desc: "Совместная закупка охлаждённого лосося по оптовой цене. Минимальная партия — 10 кг." },
  { id: "oil-400", kind: "sell", mine: true, title: "Оливковое масло E.V. · 400 л", party: "SIA Amber", price: "€ 26.00", old: "€ 31.00", save: "−16%", unit: "л", done: 220, target: 400, progLabel: "220 / 400 л", pct: 55, status: "active", min: "20 л", left: "3 дня", participants: 9,
    spec: [["Тип", "Extra Virgin"], ["Происхождение", "Испания"], ["Кислотность", "0.3%"], ["Упаковка", "канистра 5 л"], ["Срок годности", "18 мес"], ["Сертификаты", "PDO"]],
    desc: "Оптовая закупка оливкового масла Extra Virgin канистрами 5 л. Минимальная партия — 20 л." },
  // buy-side (tenders / co-purchases organized by buyers)
  { id: "beef-tender", kind: "buy", title: "Тендер: Говядина рибай · 300 кг", party: "Gobi Restaurant · +4 точки", price: "≤ € 25.00", save: "цель", unit: "кг", done: 3, target: 6, progLabel: "3 отклика поставщиков", pct: 50, status: "active", min: "30 кг", left: "4 дня", participants: 5,
    spec: [["Категория", "премиум, охлаждённая"], ["Срез", "рибай"], ["Объём", "300 кг / мес"], ["Доставка", "Рига, 2 точки"], ["Оплата", "отсрочка 14 дней"], ["Старт", "июль 2026"]],
    desc: "Покупательская закупка: 5 точек объединяют спрос на говядину рибай 300 кг/мес. Ищем поставщика с целевой ценой ≤ €25/кг. Поставщики откликаются ценовым предложением." },
  { id: "parm-120", kind: "buy", title: "Закупка: Пармезан 18 мес · 120 кг", party: "Mirastyle Group · 3 кухни", price: "≤ € 26.00", save: "цель", unit: "кг", done: 80, target: 120, progLabel: "80 / 120 кг от участников", pct: 66, status: "active", min: "10 кг", left: "5 дней", participants: 3,
    spec: [["Категория", "DOP, 18 мес"], ["Форма", "кусок / тёртый"], ["Объём", "120 кг"], ["Доставка", "Рига"], ["Оплата", "по факту"], ["Старт", "август 2026"]],
    desc: "Совместная закупка пармезана между 3 кухнями для достижения оптовой цены. Участники добирают объём до 120 кг." },
  { id: "coffee-200", kind: "buy", title: "Закупка: Кофе зерно спешелти · 200 кг", party: "6 кафе · альянс", price: "≤ € 18.00", save: "цель", unit: "кг", done: 4, target: 6, progLabel: "4 отклика обжарщиков", pct: 66, status: "soon", min: "20 кг", left: "1 день", participants: 6,
    spec: [["Категория", "specialty 84+"], ["Обжарка", "под заказ"], ["Объём", "200 кг / квартал"], ["Доставка", "Рига + Юрмала"], ["Оплата", "предоплата 50%"], ["Старт", "июль 2026"]],
    desc: "Альянс из 6 кафе ищет обжарщика на 200 кг specialty-зерна в квартал. Обжарщики откликаются предложением." },
];
const lotStatusTone = { active: "edge", soon: "warn", closed: "pos" } as const;
const lotStatusLabel = { active: "активен", soon: "скоро закр", closed: "закрыт" } as const;

function LotCard({ lot, onOpen }: { lot: Lot; onOpen: (id: string) => void }) {
  return (
    <button onClick={() => onOpen(lot.id)} className="block w-full border border-line bg-paper p-4 text-left hover:border-lot">
      <div className="mb-1 flex items-start justify-between">
        <span className="mono text-[9px] uppercase tracking-[0.06em] text-lot">group buy · {lot.kind === "sell" ? "продажа" : "закупка"}</span>
        <StatusTag tone={lotStatusTone[lot.status]}>{lotStatusLabel[lot.status]}</StatusTag>
      </div>
      <div className="text-[14px] font-semibold leading-tight">{lot.title}</div>
      <div className="mono mb-3 mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">{lot.party}</div>
      <div className="mono mb-2 text-[15px] font-semibold text-lot">{lot.price}<span className="text-[10px] text-ink-4">/{lot.unit} · {lot.save}</span></div>
      <div className="mb-1.5 h-2 bg-paper-3"><div className="h-full bg-lot" style={{ width: `${lot.pct}%` }} /></div>
      <div className="mono flex justify-between text-[10px] uppercase tracking-[0.04em] text-ink-4"><span>{lot.progLabel}</span><span>{lot.pct}%</span></div>
    </button>
  );
}

const createSellCfg: ConnectConfig = { title: "Новый лот на продажу", subtitle: "вы поставщик · выставляете оптовую партию", fields: [
  { type: "text", label: "Товар", placeholder: "напр. Свинина филейная" },
  { type: "select", label: "Объём партии", options: ["1 тонна", "500 кг", "250 кг", "Свой объём"] },
  { type: "text", label: "Оптовая цена / ед.", placeholder: "€ 4.80" },
  { type: "select", label: "Мин. партия участника", options: ["20 кг", "50 кг", "100 кг"] },
  { type: "select", label: "Срок сбора", options: ["24 часа", "3 дня", "7 дней"] },
  { type: "select", label: "Видимость участников", options: ["Скрыты (по умолчанию)", "Открыты (premium)"] },
] };
const createBuyCfg: ConnectConfig = { title: "Новый лот на закупку", subtitle: "вы покупатель · объявляете спрос / тендер", fields: [
  { type: "text", label: "Товар", placeholder: "напр. Говядина рибай" },
  { type: "select", label: "Целевой объём", options: ["300 кг / мес", "120 кг", "200 кг / квартал", "Свой объём"] },
  { type: "text", label: "Целевая цена / ед.", placeholder: "≤ € 25.00" },
  { type: "select", label: "Тип", options: ["Тендер (ищу поставщика)", "Совместная закупка (добор объёма)"] },
  { type: "select", label: "Точки / участники", options: ["Все мои точки", "Выбрать…", "Открыть альянсу"] },
  { type: "select", label: "Срок сбора откликов", options: ["3 дня", "5 дней", "7 дней"] },
] };

function LotColumn({ side, title, sub, role, roleTone, lots, create, onOpen, empty }: { side: "sell" | "buy"; title: string; sub: string; role: string; roleTone: string; lots: Lot[]; create?: { label: string; cfg: ConnectConfig }; onOpen: (id: string) => void; empty?: string }) {
  const arrow = side === "sell" ? "↑" : "↓";
  const arrowBg = side === "sell" ? "bg-pos" : "bg-edge";
  return (
    <section className={side === "sell" ? "border-r border-line" : ""}>
      <div className="flex items-center justify-between border-b border-line bg-paper-2 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className={`flex h-5 w-5 items-center justify-center ${arrowBg} text-[11px] font-bold text-paper`}>{arrow}</span>
          <div>
            <div className="text-[13px] font-semibold">{title}</div>
            <div className="mono text-[9px] uppercase tracking-[0.05em] text-ink-4">{sub}</div>
          </div>
        </div>
        <span className={`mono border px-2 py-0.5 text-[9px] uppercase tracking-[0.05em] ${roleTone}`}>{role}</span>
      </div>
      <div className="p-3">
        {create && <ConnectButton label={create.label} accent="ink" {...create.cfg} />}
        <div className={`${create ? "mt-3 " : ""}space-y-3`}>
          {lots.length ? lots.map((l) => <LotCard key={l.id} lot={l} onOpen={onOpen} />) : <div className="mono border border-dashed border-line px-4 py-8 text-center text-[10px] uppercase tracking-[0.05em] text-ink-4">{empty ?? "нет лотов"}</div>}
        </div>
      </div>
    </section>
  );
}

function LotsView({ onOpen }: { onOpen: (id: string) => void }) {
  const { mode } = useMode();
  const sell = LOTS.filter((l) => l.kind === "sell");
  const buy = LOTS.filter((l) => l.kind === "buy");
  const mySell = sell.filter((l) => l.mine);

  if (mode !== "buyer" && mode !== "supplier") {
    return (
      <>
        <SectionHead eyebrow="group buy · совместные закупки и тендеры" title="Лоты · Group Buy" />
        <div className="border border-dashed border-line bg-paper-2 px-6 py-12 text-center">
          <div className="mono mb-2 text-[11px] uppercase tracking-[0.06em] text-ink-4">режим · {MODE_BY_ID[mode]?.label ?? mode}</div>
          <div className="text-[14px] font-semibold">Лоты доступны в режимах «Покупатель» и «Поставщик»</div>
          <div className="mono mt-2 text-[10px] uppercase tracking-[0.05em] text-ink-4">видимость для этого режима настроим позже</div>
        </div>
      </>
    );
  }

  const isBuyer = mode === "buyer";
  return (
    <>
      <SectionHead eyebrow={`group buy · режим «${isBuyer ? "Покупатель" : "Поставщик"}»`} title="Лоты · Group Buy" />
      <div className="grid grid-cols-2 border border-line">
        {isBuyer ? (
          <>
            <LotColumn side="sell" title={`Продажа · все лоты · ${sell.length}`} sub="оптовые партии от поставщиков" role="доступно · просмотр + отклик" roleTone="border-line text-ink-4" lots={sell} onOpen={onOpen} />
            <LotColumn side="buy" title={`Закупка · все лоты · ${buy.length}`} sub="спрос и тендеры от покупателей" role="роль · покупатель" roleTone="border-edge text-edge" lots={buy} create={{ label: "+ Создать лот на закупку", cfg: createBuyCfg }} onOpen={onOpen} />
          </>
        ) : (
          <>
            <LotColumn side="sell" title={`Мои лоты · продажа · ${mySell.length}`} sub="выставленные вами оптовые партии" role="роль · поставщик" roleTone="border-pos text-pos" lots={mySell} create={{ label: "+ Создать лот на продажу", cfg: createSellCfg }} onOpen={onOpen} empty="у вас пока нет лотов на продажу" />
            <LotColumn side="buy" title={`Закупка · тендеры · ${buy.length}`} sub="спрос покупателей — можно откликнуться" role="доступно · отклик" roleTone="border-line text-ink-4" lots={buy} onOpen={onOpen} />
          </>
        )}
      </div>
    </>
  );
}

// Deterministic per-participant committed volumes (kg/л), derived from min lot.
function participantAmounts(lot: Lot): number[] {
  const base = parseInt(lot.min, 10) || 10;
  return Array.from({ length: lot.participants }, (_, i) => base * (1 + (i % 4)));
}

function LotView({ id }: { id: string }) {
  const { openCard } = useTabs();
  const { mode } = useMode();
  const [tariffOpen, setTariffOpen] = useState(false);
  const lot = LOTS.find((l) => l.id === id) ?? LOTS[0];
  const isSell = lot.kind === "sell";
  const amounts = participantAmounts(lot);
  const similar = LOTS.filter((l) => l.id !== lot.id && l.kind === lot.kind).slice(0, 5);
  const ctaLabel = mode === "buyer" ? "Отозваться на лот" : mode === "supplier" ? (isSell ? "Управление лотом" : "Откликнуться на закупку") : (isSell ? "Присоединиться к лоту" : "Откликнуться на закупку");
  const orgLabel = isSell ? "поставщик · профиль" : "организатор закупки";
  const joinCfg: ConnectConfig = isSell
    ? { title: lot.title, subtitle: "group buy · ваши параметры участия", fields: [
        { type: "select", label: "Ваш ресторан / точка", options: ["Gobi Restaurant · Brīvības 152", "Gobi · Čaka iela", "Все точки"] },
        { type: "select", label: `Ваш объём, ${lot.unit} (предзаполнено)`, options: ["120", "20", "50", "100", "200"] },
        { type: "select", label: "Доставка (предзаполнено)", options: ["На точку Brīvības 152", "Самовывоз со склада"] },
        { type: "text", label: "Комментарий организатору", placeholder: "необязательно" },
      ] }
    : { title: lot.title, subtitle: "закупка · ваше предложение / участие", fields: [
        { type: "select", label: "Вы участвуете как", options: ["Поставщик (ценовое предложение)", "Со-покупатель (добор объёма)"] },
        { type: "text", label: `Ваша цена / ${lot.unit}`, placeholder: lot.price.replace("≤ ", "") },
        { type: "select", label: `Объём, ${lot.unit}`, options: ["50", "100", "200", "300"] },
        { type: "text", label: "Комментарий организатору", placeholder: "сроки, условия…" },
      ] };
  return (
    <>
      <div className="mono mb-4 text-[11px] uppercase tracking-[0.06em] text-ink-4">{isSell ? "оптовая партия от поставщика" : "спрос / тендер от покупателя"} · ← назад в табах</div>
      <div className="grid grid-cols-[1fr_340px] gap-8">
        <div>
          <Badge tone="lot">Group Buy · {isSell ? "продажа" : "закупка"}</Badge>
          <h1 className="mb-2 mt-3 text-[26px] font-medium tracking-[-0.02em]">{lot.title}</h1>
          <button onClick={() => openCard({ kind: "supplier", label: lot.party, parent: "lots" })} className="mono mb-5 inline-block text-[11px] uppercase tracking-[0.05em] text-edge hover:underline">{lot.party} · {orgLabel} →</button>
          <div className="border border-lot bg-lot-soft p-5">
            <div className="mono text-[24px] font-semibold text-lot">{lot.price} {lot.old && <span className="text-[13px] text-ink-4 line-through">{lot.old}</span>} <span className="text-[12px] font-normal text-ink-4">/ {lot.unit} · {lot.save}</span></div>
            <div className="mono my-3 h-2 bg-paper-3"><div className="h-full bg-lot" style={{ width: `${lot.pct}%` }} /></div>
            <div className="mono flex justify-between text-[11px] uppercase tracking-[0.04em] text-ink-4"><span>{lot.progLabel}</span><span>{lot.pct}%</span></div>
          </div>
          <div className="mt-6 border border-line">
            <div className="mono flex items-center justify-between border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4"><span>участники · {lot.participants}</span><button onClick={() => setTariffOpen(true)} className="flex items-center gap-1.5 text-ink-5 hover:text-edge">🔒 имена скрыты</button></div>
            {amounts.map((amt, i) => (<div key={i} className="flex items-center justify-between border-b border-line px-4 py-2.5 text-[12.5px] last:border-b-0"><button onClick={() => setTariffOpen(true)} className="flex items-center gap-2 text-ink-4 hover:text-edge"><span className="flex h-6 w-6 items-center justify-center bg-paper-3 text-[10px]">🔒</span>Скрыт {isSell ? "покупатель" : "участник"} #{i + 1}</button><span className="mono font-semibold text-ink">{amt} {lot.unit}</span></div>))}
            <div className="mono bg-paper-2 px-4 py-2.5 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">объёмы участников открыты · названия компаний доступны на Enterprise-тарифе</div>
          </div>
          <div className="mt-6 border border-line">
            <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">о лоте</div>
            <p className="border-b border-line px-4 py-3 text-[13px] leading-relaxed text-ink-3">{lot.desc}</p>
            <div className="grid grid-cols-2">{lot.spec.map(([k, v], i) => (<div key={k} className={`flex justify-between border-b border-line px-4 py-2.5 text-[12.5px] ${i % 2 === 0 ? "border-r" : ""}`}><span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span><span className="font-medium">{v}</span></div>))}</div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="h-fit border border-line p-5">
            <div className="mono mb-3 text-[10px] uppercase tracking-[0.1em] text-ink-4">условия лота</div>
            {[["Осталось", lot.left], ["Участников", String(lot.participants)], ["Мин. партия", lot.min], [isSell ? "Экономия" : "Цель", lot.save === "цель" ? lot.price : lot.save]].map(([k, v]) => (<div key={k} className="mb-2 flex justify-between text-[12.5px]"><span className="text-ink-4">{k}</span><span className="mono font-semibold">{v}</span></div>))}
            <div className="mt-4"><ConnectButton label={ctaLabel} accent="ink" {...joinCfg} /></div>
            <p className="mono mt-3 text-center text-[9px] uppercase leading-relaxed tracking-[0.04em] text-ink-5">параметры заполнены автоматически · можно изменить перед отправкой</p>
          </div>

          {similar.length > 0 && (
            <div className="border border-line">
              <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">другие · похожие лоты</div>
              {similar.map((l) => (
                <div key={l.id} className="flex items-center gap-2 border-b border-line px-4 py-2.5 last:border-b-0">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12.5px] font-medium">{l.title}</div>
                    <div className="mono mt-0.5 text-[9px] uppercase tracking-[0.04em] text-ink-4">{l.price}/{l.unit} · {l.save} · {l.left}</div>
                  </div>
                  <button onClick={() => openCard({ kind: "lot", label: l.title, parent: "lots", meta: { lotId: l.id } })} className="btn-fx shrink-0 border border-line-2 px-2.5 py-1 text-[11px] font-medium hover:border-ink">Открыть</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* tariff upgrade modal */}
      {tariffOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/40 p-4" onClick={() => setTariffOpen(false)}>
          <div className="w-[460px] border border-line bg-paper" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between border-b border-line px-6 py-4">
              <div>
                <div className="mono mb-1 text-[10px] uppercase tracking-[0.1em] text-ink-4">смена тарифа</div>
                <div className="text-[16px] font-semibold tracking-[-0.02em]">Чтобы просмотреть лот — обновите тариф</div>
                <div className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">названия компаний-участников открыты на Enterprise</div>
              </div>
              <button onClick={() => setTariffOpen(false)} className="mono text-[16px] text-ink-4 hover:text-ink">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-px bg-line p-px">
              <div className="bg-paper p-4">
                <div className="mono text-[9px] uppercase tracking-[0.08em] text-ink-4">текущий</div>
                <div className="mt-1 text-[15px] font-semibold">Pro</div>
                <div className="mono mt-1 text-[12px] text-ink-4">€ 49 / мес</div>
                <ul className="mt-3 space-y-1.5 text-[12px] text-ink-3">
                  <li>· каталог и лоты</li>
                  <li>· участие в group buy</li>
                  <li>· объёмы участников</li>
                  <li className="text-ink-5">· имена компаний скрыты</li>
                </ul>
              </div>
              <div className="bg-edge-soft p-4">
                <div className="mono text-[9px] uppercase tracking-[0.08em] text-edge">рекомендуем</div>
                <div className="mt-1 text-[15px] font-semibold">Enterprise</div>
                <div className="mono mt-1 text-[12px] text-ink-4">€ 149 / мес</div>
                <ul className="mt-3 space-y-1.5 text-[12px] text-ink-3">
                  <li>· всё из Pro</li>
                  <li className="font-medium text-edge">· названия компаний-участников</li>
                  <li className="font-medium text-edge">· контакты и аналитика лотов</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-2 border-t border-line p-4">
              <button onClick={() => setTariffOpen(false)} className="btn-fx flex-1 border border-line py-2.5 text-[13px] font-medium hover:border-ink">Не сейчас</button>
              <button onClick={() => setTariffOpen(false)} className="btn-fx flex-1 bg-ink py-2.5 text-[13px] font-semibold text-paper hover:bg-edge">Обновить до Enterprise</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ---- category / filter tab ----
function filterPool(meta?: CardMeta): Prod[] {
  if (!meta) return POOL;
  if (meta.sub) return POOL.filter((p) => p.sub === meta.sub);
  if (meta.group) return POOL.filter((p) => p.group === meta.group);
  const f = meta.filterLabel ?? "";
  if (f === "Акции и скидки") return POOL.filter((p) => p.tone === "promo");
  if (f === "Новые на платформе") return POOL.filter((p) => p.badge === "NEW");
  if (f === "Group Buy лоты") return POOL.filter((p) => !!p.others);
  if (f.startsWith("SIA")) { const tok = f.replace(/^SIA /, "").split(" ")[0].toUpperCase(); return POOL.filter((p) => p.sup.toUpperCase().includes(tok)); }
  return POOL;
}

// ---- supplier comparison: built from the real suppliers of a subgroup/group ----
type Sup = { name: string; net: string; gross: string; note: string; ea: boolean; region: string; sku: string; rating: string; since: string };
function realComparison(group?: string, sub?: string, priceStr?: string): Sup[] {
  const g = CATEGORY_TREE.find((x) => catName(x.name, "ru") === group);
  const subg = g?.subgroups.find((x) => catName(x.name, "ru") === sub);
  let sups = subg ? suppliersForSubgroup(subg.suppliers) : g ? suppliersForGroup(g.slug) : [];
  if (sups.length === 0) sups = HORECA_SUPPLIERS.filter((s) => s.verified).slice(0, 4);
  const base = parseFloat((priceStr ?? "").replace(/[^\d.]/g, "")) || 20;
  return sups.slice(0, 6).map((s, i) => {
    const net = base * (0.9 + i * 0.05);
    const diff = net - base;
    return {
      name: s.name,
      net: `€ ${net.toFixed(2)}`,
      gross: `€ ${(net * 1.21).toFixed(2)}`,
      note: i === 0 ? "лучшая цена" : `${diff >= 0 ? "+" : "−"}€${Math.abs(diff).toFixed(2)}`,
      ea: s.verified,
      region: s.legalCity ? `Латвия · ${s.legalCity}` : "Латвия",
      sku: String(120 + i * 60),
      rating: `★ ${(4.9 - i * 0.1).toFixed(1)}`,
      since: String(2025 - s.tier),
    };
  });
}
function connCfg(name: string): ConnectConfig { return { title: name, subtitle: "поставщик · мясо, рыба", fields: [{ type: "select", label: "Ваш ресторан / точка", options: ["Gobi Restaurant · Brīvības 152", "Все точки"] }, { type: "multi", label: "Группы товаров", options: ["Говядина", "Свинина", "Птица", "Рыба"] }, { type: "select", label: "Оборот / мес", options: ["до €1,000", "€1,000–5,000", "€5,000+"] }, { type: "text", label: "Комментарий", placeholder: "необязательно" }] }; }

function ProductView({ label, meta }: { label: string; meta?: CardMeta }) {
  const [supIdx, setSupIdx] = useState(2);
  const [connFor, setConnFor] = useState<string | null>(null);
  const [qty, setQty] = useState(5);
  const { openCard, openCategory } = useTabs();
  const { add } = useCart();
  const SPEC = [["Тип", "филе охлаждённое"], ["Категория", "премиум"], ["Происхождение", "Латвия"], ["Срок", "14 дней +2°C"], ["Сертификаты", "EU Quality"], ["Заморозка", "chilled"]];
  const group = meta?.group ?? "Мясо и мясопродукты";
  const sub = meta?.sub ?? "Говядина свежая / охлаждённая";
  const openSub = () => openCategory({ group, sub });
  const openGroup = () => openCategory({ group });
  // real suppliers of this subgroup/group, selected first + others below
  const comp = realComparison(group, sub, meta?.price);
  const idx = Math.min(supIdx, comp.length - 1);
  const cur = comp[idx] ?? comp[0];
  const others = comp.map((s, i) => ({ s, i })).filter((x) => x.i !== idx);
  return (
    <>
      <ConnectModal open={!!connFor} onClose={() => setConnFor(null)} config={connCfg(connFor ?? "")} />
      <div className="grid grid-cols-2 gap-10">
        <div>
          <div className="flex h-[340px] items-center justify-center border border-line bg-paper-2"><span className="mono text-[10px] tracking-[0.1em] text-ink-5">PRODUCT IMAGE</span></div>
          <div className="mt-5 border border-line">
            <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">характеристики</div>
            <div className="grid grid-cols-2">{SPEC.map(([k, v], i) => (<div key={k} className={`border-b border-line px-4 py-2.5 ${i % 2 === 0 ? "border-r" : ""}`}><div className="mono text-[9px] uppercase tracking-[0.05em] text-ink-4">{k}</div><div className="text-[12.5px] font-medium">{v}</div></div>))}</div>
            <div className="px-4 py-3"><div className="mono mb-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">описание</div><p className="text-[12.5px] leading-relaxed text-ink-3">Охлаждённое филе премиум-категории. Для стейков, тартара, медальонов. Вакуум, 14 дней при +2°C.</p></div>
          </div>
        </div>
        <div>
          {/* absolute position in catalog (replaces supplier name) */}
          <div className="mono mb-3 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.05em] text-ink-4">
            <span>Каталог товаров</span><span className="text-line-3">›</span>
            <button onClick={openGroup} className="text-ink-3 hover:text-edge hover:underline">{group}</button><span className="text-line-3">›</span>
            <button onClick={openSub} className="text-edge hover:underline">{sub}</button>
          </div>
          <h1 className="mb-3 text-[24px] font-medium leading-tight tracking-[-0.02em]">{label}</h1>
          <div className="border border-line p-5">
            <div className="mono text-[28px] font-semibold">{cur.net} <span className="text-[14px] font-normal text-ink-4">/ кг · без НДС</span></div>
            <div className="mono mt-1 text-[11px] text-ink-4">НДС 21% · с НДС {cur.gross}/кг · {cur.name}</div>
            {cur.ea ? (
              <div className="mt-4 flex flex-wrap items-center gap-1.5"><Badge tone="pos">подключён</Badge><span className="mono border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-ink-4">мин. €50</span><span className="mono border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-ink-4">доставка завтра</span></div>
            ) : (<div className="mt-4 flex items-center gap-2"><StatusTag tone="warn">не подключён</StatusTag><button onClick={() => setConnFor(cur.name)} className="mono text-[10px] uppercase tracking-[0.04em] text-edge hover:underline">подключить поставщика →</button></div>)}
            <div className="mt-4 flex gap-2">
              <div className="flex items-center border border-line">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-paper-2">−</button>
                <span className="mono px-4">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="px-3 py-2 hover:bg-paper-2">+</button>
              </div>
              <button onClick={() => add({ name: label, sup: cur.name, price: cur.net, connected: cur.ea }, qty)} className="btn-fx flex-1 bg-ink text-[12.5px] font-medium text-paper hover:bg-edge">+ В корзину</button>
            </div>
          </div>
          {/* price comparison: selected first (with supplier info), others below */}
          <div className="mt-5 border border-line">
            <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">цены поставщиков · {comp.length} · /кг без НДС</div>
            {/* selected, expanded */}
            <div className="border-b border-line bg-edge-soft px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center bg-ink text-[12px] font-semibold text-paper">{cur.name.replace(/^SIA |^AS /, "")[0]}</span><div><div className="text-[13px] font-semibold">{cur.name}</div><div className="mono text-[9px] uppercase tracking-[0.05em] text-edge">выбранный поставщик</div></div></div>
                <div className="text-right"><div className="mono text-[15px] font-semibold">{cur.net}</div><div className="mono text-[9px] text-ink-4">с НДС {cur.gross}</div></div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-edge/30 pt-3">
                {[["Регион", cur.region], ["SKU в каталоге", cur.sku], ["Рейтинг", `${cur.rating} / 5`], ["На платформе", `с ${cur.since}`]].map(([k, v]) => (<div key={k} className="flex justify-between text-[11.5px]"><span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span><span className="font-medium">{v}</span></div>))}
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-edge/30 pt-2.5">
                {cur.ea ? <Badge tone="pos">подключён</Badge> : <button onClick={() => setConnFor(cur.name)} className="mono text-[10px] uppercase tracking-[0.04em] text-edge hover:underline">подключить поставщика →</button>}
                <button onClick={() => openCard({ kind: "supplier", label: cur.name, parent: "list" })} className="mono text-[10px] uppercase tracking-[0.05em] text-edge hover:underline">смотреть профиль →</button>
              </div>
            </div>
            {/* others */}
            <div className="mono bg-paper-2 px-4 py-1.5 text-[9px] uppercase tracking-[0.08em] text-ink-4">другие поставщики · {others.length}</div>
            {others.map(({ s, i }) => (
              <div key={s.name} className={`flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0 ${!s.ea ? "bg-warn-soft" : ""}`}>
                <div className="flex items-center gap-2"><span className="text-[12.5px] font-semibold">{s.name}</span>{s.ea ? <Badge tone="pos">связь</Badge> : <button onClick={() => setConnFor(s.name)} className="mono text-[9px] uppercase tracking-[0.04em] text-edge hover:underline">подключить →</button>}<span className="mono text-[9px] text-ink-4">{s.rating}</span></div>
                <div className="flex items-center gap-3"><span className="mono text-[13px] font-semibold">{s.net}</span><button onClick={() => setSupIdx(i)} className="mono w-[100px] border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] hover:border-ink hover:bg-ink hover:text-paper">заменить →</button></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
const SUP_RATING_PARTS: [string, string][] = [["Качество товара", "4.9"], ["Соблюдение сроков", "4.7"], ["Цена / условия", "4.6"], ["Отклик и поддержка", "4.8"]];
const supInitials = (name: string) => name.replace(/^(SIA|AS)\s+/i, "").slice(0, 2).toUpperCase();

function SupRatingHover({ score }: { score: string }) {
  return (
    <span className="group/rat relative inline-flex cursor-default items-center gap-1">
      <span className="mono text-[12.5px] font-semibold text-warn">★ {score}</span>
      <span className="mono text-[10px] text-ink-4">/ 5</span>
      <span className="pointer-events-none absolute left-0 top-full z-30 mt-1.5 hidden w-[244px] border border-line bg-paper p-3.5 text-left shadow-[0_8px_24px_rgba(10,10,12,0.16)] group-hover/rat:block">
        <span className="mono mb-2.5 block text-[9px] uppercase tracking-[0.06em] text-ink-4">рейтинг поставщика · 128 отзывов</span>
        {SUP_RATING_PARTS.map(([k, v]) => (
          <span key={k} className="mb-2 flex items-center gap-2 text-[11px]">
            <span className="flex-1 text-ink-3">{k}</span>
            <span className="inline-block h-1.5 w-[64px] bg-paper-3"><span className="block h-full bg-warn" style={{ width: `${(parseFloat(v) / 5) * 100}%` }} /></span>
            <span className="mono w-7 text-right font-semibold">{v}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

function SupplierView({ name }: { name: string }) {
  const { openCard, openCategory } = useTabs();
  const sup = HORECA_SUPPLIERS.find((s) => s.name.toUpperCase() === name.toUpperCase()) ?? SUPPLIERS_BY_SLUG["reaton-food"];
  const connected = sup.verified;
  const rating = (4.9 - (sup.tier - 1) * 0.1).toFixed(1);
  const [tab, setTab] = useState<"all" | "popular" | "new">("all");
  const [cat, setCat] = useState<string | null>(null);
  const [modal, setModal] = useState<null | "manage" | "message">(null);
  const [conn, setConn] = useState(false);

  // the supplier's real catalog items (from POOL), with a fallback
  let prods = POOL.filter((p) => p.sup.toUpperCase() === sup.name.toUpperCase());
  if (prods.length === 0) prods = POOL.filter((p) => sup.categories.some((c) => catName(GROUP_BY_SLUG[c].name, "ru") === p.group)).slice(0, 9);
  let items = prods;
  if (tab === "popular") items = items.filter((p) => p.others || p.tone === "promo");
  if (tab === "new") items = items.filter((p) => p.badge === "NEW");
  if (cat) items = items.filter((p) => p.group === catName(GROUP_BY_SLUG[cat].name, "ru"));
  const title = tab === "all" ? "Все товары" : tab === "popular" ? "Популярные товары" : "Новинки";

  return (
    <>
      <ConnectModal open={conn} onClose={() => setConn(false)} config={connCfg(sup.name)} />
      {/* header */}
      <div className="flex items-start gap-5 border border-line bg-paper p-6">
        <span className="mono flex h-16 w-16 items-center justify-center bg-pos-soft text-[18px] font-semibold text-pos">{supInitials(sup.name)}</span>
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-3">
            <h1 className="text-[24px] font-medium tracking-[-0.02em]">{sup.name}</h1>
            {connected ? <StatusTag tone="pos">подключён</StatusTag> : <StatusTag tone="warn">не подключён</StatusTag>}
            {sup.verified && <StatusTag tone="edge">verified</StatusTag>}
            <SupRatingHover score={rating} />
          </div>
          <div className="mono flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.05em]">
            <span className="font-semibold text-pos">поставщик</span>
            {sup.categories.map((c) => (
              <span key={c} className="flex items-center gap-2"><span className="text-line-3">·</span><button onClick={() => { setCat(c); setTab("all"); }} className={`hover:text-edge hover:underline ${cat === c ? "text-edge" : "text-ink-4"}`}>{catName(GROUP_BY_SLUG[c].name, "ru")}</button></span>
            ))}
          </div>
        </div>
        <div className="flex flex-shrink-0 items-center gap-2">
          <button onClick={() => setModal("message")} className="border border-line-2 px-4 py-2.5 text-[13px] font-medium hover:border-ink">Написать поставщику</button>
          {connected
            ? <button onClick={() => setModal("manage")} className="bg-ink px-4 py-2.5 text-[13px] font-semibold text-paper hover:bg-edge">Управлять подключением</button>
            : <button onClick={() => setConn(true)} className="bg-ink px-4 py-2.5 text-[13px] font-semibold text-paper hover:bg-edge">Подключить поставщика</button>}
        </div>
      </div>

      {/* Каталог компании · tabs */}
      <div className="mt-5 mb-3.5 flex flex-wrap items-end justify-between gap-2 border-b border-line pb-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mono text-[10px] uppercase tracking-[0.12em] text-ink-4">Каталог компании</span>
          <span className="text-ink-5">·</span>
          {([["all", "все товары"], ["popular", "популярные"], ["new", "новые"]] as const).map(([id, lbl]) => (
            <button key={id} onClick={() => setTab(id)} className={`mono px-2 py-[3px] text-[10px] uppercase tracking-[0.06em] ${tab === id ? "border border-ink bg-ink text-paper" : "border border-line text-ink-4 hover:border-ink"}`}>{lbl}</button>
          ))}
          {cat && <button onClick={() => setCat(null)} className="mono flex items-center gap-1 border border-edge bg-edge-soft px-2 py-[3px] text-[10px] uppercase tracking-[0.06em] text-edge">{catName(GROUP_BY_SLUG[cat].name, "ru")} ✕</button>}
        </div>
        <span className="mono text-[10px] uppercase tracking-[0.05em] text-ink-4">{items.length} SKU</span>
      </div>
      <div className="mb-3 text-[18px] font-medium tracking-[-0.015em]">{title}{cat ? ` · ${catName(GROUP_BY_SLUG[cat].name, "ru")}` : ""}</div>
      {items.length > 0 ? (
        <div className="grid grid-cols-4 gap-3">
          {items.map((p, i) => (
            <button key={i} onClick={() => openCard({ kind: "product", label: p.name, parent: "list", meta: { group: p.group, sub: p.sub, sup: p.sup, price: p.price } })} className="relative block border border-line bg-paper pb-3 text-left hover:border-ink">
              {p.badge && <span className={`mono absolute right-0 top-0 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em] text-paper ${badgeBg[p.tone ?? "promo"]}`}>{p.badge}</span>}
              <div className="flex h-[100px] items-center justify-center bg-paper-2"><span className="mono text-[9px] text-ink-5">PRODUCT</span></div>
              <span onClick={(e) => { e.stopPropagation(); openCategory({ group: p.group }); }} className="mono mx-3 mb-1 mt-2.5 block w-fit cursor-pointer text-[8px] uppercase tracking-[0.05em] text-edge hover:underline">{p.group}</span>
              <div className="mx-3 mb-2 min-h-[32px] text-[12.5px] font-semibold leading-tight">{p.name}</div>
              <div className="mono mx-3 text-[14px] font-semibold">{p.price}</div>
            </button>
          ))}
        </div>
      ) : (
        <div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">в этом фильтре нет товаров</div>
      )}

      {/* modals */}
      {modal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/40 p-4" onClick={() => setModal(null)}>
          <div className="w-[460px] border border-line bg-paper" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between border-b border-line px-6 py-4">
              <div>
                <div className="mono mb-1 text-[10px] uppercase tracking-[0.1em] text-ink-4">{modal === "manage" ? "управление подключением" : "сообщение поставщику"}</div>
                <div className="text-[16px] font-semibold tracking-[-0.02em]">{sup.name}</div>
              </div>
              <button onClick={() => setModal(null)} className="mono text-[16px] text-ink-4 hover:text-ink">✕</button>
            </div>
            {modal === "manage" ? (
              <div className="px-6 py-5">
                <div className="mb-4 flex items-center gap-2 border border-pos bg-pos-soft px-3 py-2.5"><Badge tone="pos">подключение активно</Badge><span className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">автопродление</span></div>
                <div className="space-y-2">
                  {["Изменить условия подключения", "Настроить точки доставки", "Приостановить заказы", "Отключить поставщика"].map((a, i) => (
                    <button key={a} className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left text-[12.5px] hover:border-ink ${i === 3 ? "border-line text-neg" : "border-line"}`}>{a}<span className="mono text-ink-4">→</span></button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="px-6 py-5">
                <label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">Сообщение</label>
                <textarea rows={4} placeholder="Здравствуйте! Интересует актуальный прайс…" className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" />
                <div className="mt-4 flex gap-2">
                  <button onClick={() => setModal(null)} className="flex-1 border border-line py-2.5 text-[13px] font-medium hover:border-ink">Отмена</button>
                  <button onClick={() => setModal(null)} className="flex-1 bg-ink py-2.5 text-[13px] font-semibold text-paper hover:bg-edge">Отправить</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function CatalogTabHost() {
  const { active, section, cards, openCard, listFilter, setListFilter, openCategory } = useTabs();
  const openProduct = (p: Prod) => openCard({ kind: "product", label: p.name, parent: section, meta: { group: p.group, sub: p.sub, sup: p.sup, price: p.price } });
  const openLot = (id: string) => { const l = LOTS.find((x) => x.id === id); openCard({ kind: "lot", label: l?.title ?? id, parent: "lots", meta: { lotId: id } }); };
  // picking a group/subgroup filters the "Все товары" list in place (no per-group tab)
  const onPick = (p: Pick) => openCategory(p.label === "Все категории" ? null : { group: p.group, sub: p.sub, filterLabel: p.filterLabel });

  const card = active.type === "card" ? cards.find((c) => c.id === active.id) : null;

  return (
    <div className="mx-auto flex max-w-shell">
      <CatalogSidebar onPick={onPick} activeSub={listFilter?.sub} />
      <div className="min-w-0 flex-1 px-6 py-6">
        {active.type === "section" && section === "list" && <ListView open={openProduct} filter={listFilter} onCrumb={setListFilter} onReset={() => setListFilter(null)} />}
        {active.type === "section" && section === "promo" && <PromoView open={openProduct} />}
        {active.type === "section" && section === "new" && <NewView open={openProduct} />}
        {active.type === "section" && section === "favorites" && <FavView open={openProduct} />}
        {active.type === "section" && section === "lots" && <LotsView onOpen={openLot} />}
        {card?.kind === "product" && <ProductView label={card.label} meta={card.meta} />}
        {card?.kind === "supplier" && <SupplierView name={card.label} />}
        {card?.kind === "lot" && <LotView id={card.meta?.lotId ?? "pork-1t"} />}
      </div>
    </div>
  );
}
