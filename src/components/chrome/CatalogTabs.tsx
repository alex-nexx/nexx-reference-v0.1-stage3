"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Section = "list" | "promo" | "lots" | "new" | "favorites";
export type CardKind = "product" | "supplier" | "lot" | "category";
export type CardMeta = { group?: string; sub?: string; sup?: string; price?: string; filterLabel?: string; lotId?: string };
export type Card = { id: string; kind: CardKind; label: string; parent: Section; meta?: CardMeta };

type View = { type: "section"; section: Section } | { type: "card"; id: string };

type Ctx = {
  section: Section;            // active section
  cards: Card[];               // open cards
  active: View;                // current view
  canBack: boolean;
  goSection: (s: Section) => void;
  openCard: (c: Omit<Card, "id">) => void;
  closeCard: (id: string) => void;
  selectCard: (id: string) => void;
  back: () => void;
  cardsOf: (s: Section) => Card[];
  listFilter: CardMeta | null;            // category/group filter on the "Все товары" section
  setListFilter: (m: CardMeta | null) => void;
  openCategory: (m: CardMeta | null) => void; // set filter + jump to the list section
  query: string;                          // free-text search within the catalog (nav search)
  setQuery: (q: string) => void;
  openCardBackground: (c: Omit<Card, "id">) => void; // открыть карточку в фоне (не переключая фокус)
  analogOf: { name: string; group: string } | null;  // режим «поиск аналогов» для товара
  setAnalogOf: (a: { name: string; group: string } | null) => void;
};
const C = createContext<Ctx | null>(null);
export const useTabs = () => useContext(C)!;
const MAX = 10;
const TABS_KEY = "nexx_catalog_tabs"; // персистентность открытых карточек между публичными каталогами
let cardSeq = 0; // монотонный счётчик — гарантирует уникальный id даже при открытии в одну мс

export function CatalogTabsProvider({ children }: { children: ReactNode }) {
  const [cards, setCards] = useState<Card[]>([]);
  const [active, setActive] = useState<View>({ type: "section", section: "list" });
  const [history, setHistory] = useState<View[]>([]);
  const section: Section = active.type === "section" ? active.section : cards.find((c) => c.id === (active as any).id)?.parent ?? "list";

  const push = (v: View) => { setHistory((h) => [...h, active]); setActive(v); };

  const goSection = (s: Section) => push({ type: "section", section: s });
  const selectCard = (id: string) => push({ type: "card", id });
  const openCard: Ctx["openCard"] = (c) => {
    const existing = cards.find((x) => x.kind === c.kind && x.label === c.label);
    if (existing) {
      // повторное открытие — поднимаем карточку влево (в начало)
      setCards((prev) => [existing, ...prev.filter((x) => x.id !== existing.id)]);
      push({ type: "card", id: existing.id });
      return;
    }
    const id = `${c.kind}-${Date.now()}-${cardSeq++}`;
    // новая карточка появляется слева; при переполнении самые старые (справа) выпадают
    setCards((prev) => { let next = [{ ...c, id }, ...prev]; if (next.length > MAX) next = next.slice(0, MAX); return next; });
    push({ type: "card", id });
  };
  const openCardBackground: Ctx["openCardBackground"] = (c) => {
    const existing = cards.find((x) => x.kind === c.kind && x.label === c.label);
    if (existing) return; // уже открыта — фон ничего не меняет
    const id = `${c.kind}-${Date.now()}-${cardSeq++}`;
    // добавляем слева, но БЕЗ push — фокус остаётся на текущем экране
    setCards((prev) => { let next = [{ ...c, id }, ...prev]; if (next.length > MAX) next = next.slice(0, MAX); return next; });
  };
  const closeCard = (id: string) => {
    const remainingCards = cards.filter((x) => x.id !== id);
    const newHistory = history.filter((v) => !(v.type === "card" && v.id === id));
    setCards(remainingCards);
    if (active.type === "card" && active.id === id) {
      // return to where we came from: most recent still-existing view in history
      let i = newHistory.length - 1;
      while (i >= 0 && newHistory[i].type === "card" && !remainingCards.find((c) => c.id === (newHistory[i] as { id: string }).id)) i--;
      if (i < 0) {
        const parent = cards.find((c) => c.id === id)?.parent ?? "list";
        setActive({ type: "section", section: parent });
        setHistory([]);
      } else {
        setActive(newHistory[i]);
        setHistory(newHistory.slice(0, i));
      }
    } else {
      setHistory(newHistory);
    }
  };
  const back = () => {
    setHistory((h) => {
      if (!h.length) return h;
      const prev = h[h.length - 1];
      // skip closed cards
      let i = h.length - 1;
      while (i >= 0 && h[i].type === "card" && !cards.find((c) => c.id === (h[i] as any).id)) i--;
      if (i < 0) { setActive({ type: "section", section: "list" }); return []; }
      setActive(h[i]);
      return h.slice(0, i);
    });
  };
  const cardsOf = (s: Section) => cards.filter((c) => c.parent === s);

  const [listFilter, setListFilter] = useState<CardMeta | null>(null);
  const openCategory = (m: CardMeta | null) => { setListFilter(m); push({ type: "section", section: "list" }); };

  const [query, setQuery] = useState("");
  const [analogOf, setAnalogOf] = useState<{ name: string; group: string } | null>(null);

  // персистентность состояния табов между переходами по публичным каталогам (sessionStorage)
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") { setHydrated(true); return; }
    try {
      const raw = window.sessionStorage.getItem(TABS_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (Array.isArray(s.cards)) setCards(s.cards);
        if (s.active) setActive(s.active);
        if (Array.isArray(s.history)) setHistory(s.history);
        if ("listFilter" in s) setListFilter(s.listFilter);
        if (typeof s.query === "string") setQuery(s.query);
        if ("analogOf" in s) setAnalogOf(s.analogOf);
      }
    } catch { /* ignore malformed storage */ }
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.sessionStorage.setItem(TABS_KEY, JSON.stringify({ cards, active, history, listFilter, query, analogOf }));
  }, [hydrated, cards, active, history, listFilter, query, analogOf]);

  return <C.Provider value={{ section, cards, active, canBack: history.length > 0, goSection, openCard, openCardBackground, closeCard, selectCard, back, cardsOf, listFilter, setListFilter, openCategory, query, setQuery, analogOf, setAnalogOf }}>{children}</C.Provider>;
}

const SECTIONS: { id: Section; label: string; count?: string; dot?: string }[] = [
  { id: "list", label: "Все товары" },
  { id: "promo", label: "Акции", count: "28", dot: "bg-promo" },
  { id: "lots", label: "Лоты", count: "4", dot: "bg-lot" },
  { id: "new", label: "Новинки", count: "12" },
  { id: "favorites", label: "Избранное", count: "42" },
];

const PARENT_DOT: Record<Section, string> = { list: "bg-ink-5", promo: "bg-promo", lots: "bg-lot", new: "bg-edge", favorites: "bg-ink-4" };

// Открытые карточки: до INLINE_MAX видны инлайн, остальные (5-я и далее) уходят в overflow-дропдаун.
const INLINE_MAX = 4;

export function CatalogNav() {
  const { active, section, goSection, selectCard, closeCard, cards, canBack, back, query, setQuery, setAnalogOf } = useTabs();
  const isCardActive = (id: string) => active.type === "card" && active.id === id;
  const isSecActive = (s: Section) => active.type === "section" && section === s;
  const onList = active.type === "section" && section === "list"; // показан ли сейчас список «Все товары»

  const inlineCards = cards.slice(0, INLINE_MAX);
  const overflowCards = cards.slice(INLINE_MAX);
  const hasOverflow = overflowCards.length > 0;

  const [menu, setMenu] = useState(false);
  useEffect(() => { if (!hasOverflow) setMenu(false); }, [hasOverflow]);
  const overflowActive = active.type === "card" && overflowCards.some((c) => c.id === (active as { id: string }).id);
  const activeOverflowCard = overflowActive ? cards.find((c) => c.id === (active as { id: string }).id) : null;

  return (
    <div className="flex items-stretch border-b border-line bg-paper">
      <div className="mx-auto flex w-full max-w-shell items-stretch px-2">
        {/* back */}
        <button onClick={back} disabled={!canBack} className={`mono flex flex-shrink-0 items-center border-r border-line px-3 text-[12px] ${canBack ? "text-ink hover:bg-paper-2" : "text-ink-5"}`} title="Назад">←</button>

        {/* SUB-MENU: section tabs — fixed, never shrink */}
        <div className="flex flex-shrink-0 items-stretch">
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => goSection(s.id)} className={`-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-[12.5px] font-medium ${isSecActive(s.id) ? "border-ink text-ink" : "border-transparent text-ink-4 hover:text-ink"}`}>
              {s.dot && <span className={`h-1.5 w-1.5 ${s.dot}`} />}{s.label}{s.count && <span className="mono border border-line bg-paper-2 px-[5px] py-px text-[10px] text-ink-5">{s.count}</span>}
            </button>
          ))}
        </div>

        {/* divider between sub-menu and opened cards */}
        {cards.length > 0 && <span className="my-2 w-px flex-shrink-0 bg-line-3" />}

        {/* OPENED CARDS rail — до 4 инлайн (гибкая ширина, новейшая слева), 5-я и далее → overflow */}
        <div className="flex min-w-0 flex-1 items-stretch">
          {inlineCards.map((c) => (
            <div key={c.id} title={c.label} className={`group/tab -mb-px flex min-w-[60px] max-w-[200px] flex-1 items-center gap-1.5 border-b-2 border-l border-l-line bg-paper-2 px-2.5 py-2.5 first:border-l-0 ${isCardActive(c.id) ? "border-b-edge" : "border-b-transparent"}`}>
              <span className={`h-1.5 w-1.5 flex-shrink-0 ${PARENT_DOT[c.parent]}`} />
              <button onClick={() => selectCard(c.id)} className={`min-w-0 flex-1 truncate text-left text-[12px] ${isCardActive(c.id) ? "font-semibold text-ink" : "text-ink-4 hover:text-ink"}`}>{c.label}</button>
              <button onClick={() => closeCard(c.id)} className="mono flex-shrink-0 text-[11px] text-ink-5 hover:text-neg">✕</button>
            </div>
          ))}
        </div>

        {/* overflow (5-я карточка и далее) — отдельный фикс. блок, не наезжает на поиск */}
        {hasOverflow && (
          <div className="relative flex flex-shrink-0 items-stretch border-l border-l-line">
            <button onClick={() => setMenu((m) => !m)} className={`-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-[12px] ${menu || overflowActive ? "border-edge text-ink" : "border-transparent text-ink-4 hover:text-ink"}`}>
              <span className="flex flex-col gap-[2px]"><span className="h-px w-3.5 bg-current" /><span className="h-px w-3.5 bg-current" /><span className="h-px w-3.5 bg-current" /></span>
              {activeOverflowCard && <span className="max-w-[90px] truncate font-semibold">{activeOverflowCard.label}</span>}
              <span className="mono border border-line bg-paper-2 px-[5px] py-px text-[10px] text-ink-5">+{overflowCards.length}</span>
              <span className="mono text-[9px] text-ink-4">{menu ? "▴" : "▾"}</span>
            </button>
            {menu && (
              <div className="absolute right-0 top-full z-20 mt-px w-[280px] border border-line bg-paper shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                <div className="mono flex items-center justify-between border-b border-line bg-paper-2 px-3 py-2 text-[10px] uppercase tracking-[0.08em] text-ink-4"><span>ещё открыто · {overflowCards.length}</span><button onClick={() => setMenu(false)} className="text-ink-5 hover:text-ink">✕</button></div>
                <div className="max-h-[320px] overflow-y-auto">
                  {overflowCards.map((c) => (
                    <div key={c.id} className={`flex items-center gap-2 border-b border-line px-3 py-2 last:border-b-0 ${isCardActive(c.id) ? "bg-edge-soft" : "hover:bg-paper-2"}`}>
                      <span className={`h-1.5 w-1.5 flex-shrink-0 ${PARENT_DOT[c.parent]}`} />
                      <button onClick={() => { selectCard(c.id); setMenu(false); }} className={`flex-1 truncate text-left text-[12.5px] ${isCardActive(c.id) ? "font-semibold text-ink" : "text-ink-3 hover:text-ink"}`}>{c.label}</button>
                      <button onClick={() => closeCard(c.id)} className="mono flex-shrink-0 text-[11px] text-ink-5 hover:text-neg">✕</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* nav search (справа) — одинаковая ширина с поиском в других разделах (300px) */}
        <div className="flex flex-shrink-0 items-center pl-2">
          <div className="flex w-[300px] items-center gap-2 border border-line bg-paper-2 px-3 py-2">
            <span className="text-ink-4">⌕</span>
            <input
              value={query}
              onChange={(e) => { const v = e.target.value; setQuery(v); setAnalogOf(null); if (v && !onList) goSection("list"); }}
              placeholder="Поиск в каталоге…"
              className="min-w-0 flex-1 bg-transparent text-[12.5px] outline-none"
            />
            {query && <button onClick={() => setQuery("")} className="mono text-[11px] text-ink-4 hover:text-ink">✕</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
