"use client";
import { useState } from "react";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
import { Picker } from "@/components/ui/Picker";

// US-CAT-01..06 · Кабинет поставщика — каталог товаров (категории + позиции CRUD).
// Покупатели видят активные позиции в публичном каталоге / поиске. Цены — из прайс-листа.
type Item = { id: number; name: string; cat: string; unit: string; price: string; active: boolean };
const CATS0 = ["Мясо", "Рыба и морепродукты", "Бакалея", "Молочные продукты", "Напитки"];
const SEED: Item[] = [
  { id: 1, name: "Говядина рибай dry-aged", cat: "Мясо", unit: "кг", price: "32.50", active: true },
  { id: 2, name: "Свинина карбонад", cat: "Мясо", unit: "кг", price: "8.90", active: true },
  { id: 3, name: "Куриное филе охл.", cat: "Мясо", unit: "кг", price: "6.40", active: true },
  { id: 4, name: "Лосось норвежский, свежий", cat: "Рыба и морепродукты", unit: "кг", price: "22.80", active: true },
  { id: 5, name: "Креветки king size 16/20", cat: "Рыба и морепродукты", unit: "кг", price: "18.50", active: false },
  { id: 6, name: "Оливковое масло Extra Virgin 5л", cat: "Бакалея", unit: "шт", price: "31.20", active: true },
  { id: 7, name: "Мука пшеничная в/с 25кг", cat: "Бакалея", unit: "меш", price: "14.10", active: true },
  { id: 8, name: "Пармезан 18 мес", cat: "Молочные продукты", unit: "кг", price: "26.40", active: true },
  { id: 9, name: "Сливки 33% 1л", cat: "Молочные продукты", unit: "шт", price: "3.80", active: true },
];

const inp = "w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink";
const lbl = "mono text-[10px] uppercase tracking-[0.06em] text-ink-4";
type Draft = { name: string; cat: string; unit: string; price: string };
const EMPTY: Draft = { name: "", cat: "", unit: "кг", price: "" };

export default function Page() {
  const [items, setItems] = useState<Item[]>(SEED);
  const [cats, setCats] = useState<string[]>(CATS0);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [editId, setEditId] = useState<number | null>(null); // null = закрыто, 0 = новая, >0 = правка
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [newCat, setNewCat] = useState("");

  const ql = q.trim().toLowerCase();
  const list = items.filter((i) => (filter === "all" || i.cat === filter) && (!ql || i.name.toLowerCase().includes(ql)));
  const activeN = items.filter((i) => i.active).length;

  const openNew = () => { setEditId(0); setDraft({ ...EMPTY, cat: cats[0] ?? "" }); setOpen(true); };
  const openEdit = (it: Item) => { setEditId(it.id); setDraft({ name: it.name, cat: it.cat, unit: it.unit, price: it.price }); setOpen(true); };
  const close = () => { setOpen(false); setEditId(null); };
  const canSave = !!draft.name.trim() && !!draft.cat && !!draft.unit.trim() && !!draft.price.trim();
  const save = () => {
    if (!canSave) return;
    if (editId && editId > 0) setItems((xs) => xs.map((x) => (x.id === editId ? { ...x, ...draft, name: draft.name.trim() } : x)));
    else setItems((xs) => [{ id: (xs.at(-1)?.id ?? 0) + 1, name: draft.name.trim(), cat: draft.cat, unit: draft.unit.trim(), price: draft.price.trim(), active: true }, ...xs]);
    close();
  };
  const toggle = (id: number) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, active: !x.active } : x)));
  const remove = (id: number) => setItems((xs) => xs.filter((x) => x.id !== id));
  const addCat = () => { const c = newCat.trim(); if (c && !cats.includes(c)) { setCats((xs) => [...xs, c]); setNewCat(""); } };

  return (
    <>
      <HintBar ctx="Sales · Каталог товаров" url="app.nexx.business/sales/catalog" right="supplier mode" />
      <div className="px-6 py-6">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-[22px] font-medium tracking-[-0.02em]">Каталог товаров</h1>
            <div className="mono mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">ваши позиции · покупатели видят активные в поиске · цены из прайс-листа</div>
          </div>
          <button onClick={openNew} className="btn-fx flex-shrink-0 bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">+ Добавить позицию</button>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-3">
          {[["Позиций", String(items.length)], ["Активных", `${activeN}`], ["Категорий", String(cats.length)]].map(([l, v]) => (
            <div key={l} className="border border-line bg-paper p-3"><div className="mono text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{l}</div><div className="mono mt-1 text-[18px] font-semibold">{v}</div></div>
          ))}
        </div>

        {/* поиск + фильтр по категориям */}
        <div className="mb-3 flex items-center gap-2 border border-line bg-paper-2 px-3 py-2.5">
          <span className="text-ink-4">⌕</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск по позициям…" className="min-w-0 flex-1 bg-transparent text-[13px] outline-none" />
          {q && <button onClick={() => setQ("")} className="mono text-[11px] text-ink-4 hover:text-ink">✕</button>}
        </div>
        <div className="mb-4 flex flex-wrap gap-1">
          {[{ id: "all", label: "Все" }, ...cats.map((c) => ({ id: c, label: c }))].map((c) => {
            const n = c.id === "all" ? items.length : items.filter((i) => i.cat === c.id).length;
            return (
              <button key={c.id} onClick={() => setFilter(c.id)} className={`mono flex items-center gap-1.5 border px-3 py-1.5 text-[11px] uppercase tracking-[0.05em] ${filter === c.id ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>
                {c.label}<span className={`mono border px-[5px] py-px text-[10px] ${filter === c.id ? "border-paper/40 text-paper" : "border-line bg-paper-2 text-ink-5"}`}>{n}</span>
              </button>
            );
          })}
        </div>

        {/* таблица позиций */}
        {list.length === 0 ? (
          <div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">нет позиций · добавьте первую</div>
        ) : (
          <div className="border border-line bg-paper">
            <div className="mono grid grid-cols-[1fr_180px_70px_110px_100px_150px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4">
              <span>Позиция</span><span>Категория</span><span>Ед.</span><span>Цена</span><span>Статус</span><span>Действия</span>
            </div>
            {list.map((i) => (
              <div key={i.id} className={`grid grid-cols-[1fr_180px_70px_110px_100px_150px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0 hover:bg-paper-2 ${i.active ? "" : "opacity-60"}`}>
                <span className="truncate font-medium">{i.name}</span>
                <span className="mono text-[11px] text-ink-4">{i.cat}</span>
                <span className="mono text-ink-4">{i.unit}</span>
                <span className="mono font-semibold">€ {i.price}</span>
                <span>{i.active ? <StatusTag tone="pos">активна</StatusTag> : <StatusTag tone="ink">скрыта</StatusTag>}</span>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => openEdit(i)} className="btn-fx border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] hover:border-ink">Изм.</button>
                  <button onClick={() => toggle(i.id)} className="btn-fx border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] hover:border-ink">{i.active ? "Скрыть" : "Показать"}</button>
                  <button onClick={() => remove(i.id)} className="mono px-1 text-[12px] text-ink-4 hover:text-neg">✕</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* управление категориями */}
        <div className="mt-4 border border-line bg-paper-2 p-4">
          <div className="mono mb-2 text-[10px] uppercase tracking-[0.06em] text-ink-4">категории каталога · {cats.length}</div>
          <div className="mb-3 flex flex-wrap gap-1.5">
            {cats.map((c) => <span key={c} className="mono border border-line bg-paper px-2.5 py-1 text-[11px] text-ink-3">{c}</span>)}
          </div>
          <div className="flex gap-2">
            <input value={newCat} onChange={(e) => setNewCat(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addCat()} placeholder="Новая категория" className="flex-1 border border-line bg-paper px-3 py-2 text-[12.5px] outline-none focus:border-ink" />
            <button onClick={addCat} disabled={!newCat.trim()} className={`btn-fx px-4 py-2 text-[12px] font-medium ${newCat.trim() ? "bg-ink text-paper hover:bg-edge" : "border border-line text-ink-5"}`}>+ Категория</button>
          </div>
        </div>

        <div className="mono mt-3 border-l-2 border-edge pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">импорт прайс-листа (Excel) и синк номенклатуры из Syrve — на странице «Прайс-листы» и в интеграциях</div>
      </div>

      {/* модал добавления/правки */}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 p-6" onClick={close}>
          <div className="w-full max-w-[460px] border border-line bg-paper shadow-[0_24px_64px_rgba(10,10,12,0.28)]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="mono text-[10px] uppercase tracking-[0.1em] text-ink-4">{editId && editId > 0 ? "правка позиции" : "новая позиция"}</span>
              <button onClick={close} className="mono text-[12px] text-ink-4 hover:text-ink">✕</button>
            </div>
            <div className="space-y-3 px-5 py-5">
              <div><label className={lbl}>Название *</label><input value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} placeholder="напр. Говядина рибай" className={`mt-1.5 ${inp}`} /></div>
              <div><label className={lbl}>Категория *</label>
                <Picker options={cats} value={draft.cat} onChange={(v) => setDraft((d) => ({ ...d, cat: v }))} className="mt-1.5" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className={lbl}>Единица *</label><input value={draft.unit} onChange={(e) => setDraft((d) => ({ ...d, unit: e.target.value }))} placeholder="кг / шт / л" className={`mt-1.5 ${inp}`} /></div>
                <div><label className={lbl}>Цена, € *</label><input value={draft.price} onChange={(e) => setDraft((d) => ({ ...d, price: e.target.value }))} placeholder="0.00" className={`mt-1.5 ${inp}`} /></div>
              </div>
            </div>
            <div className="flex gap-2 border-t border-line px-5 py-3">
              <button onClick={close} className="btn-fx flex-1 border border-line py-2.5 text-[12.5px] font-medium hover:border-ink">Отмена</button>
              <button onClick={save} disabled={!canSave} className={`btn-fx flex-1 py-2.5 text-[12.5px] font-semibold ${canSave ? "bg-pos text-paper hover:opacity-90" : "border border-line text-ink-5"}`}>{editId && editId > 0 ? "Сохранить" : "Добавить"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
