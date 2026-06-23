"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type CartItem = { key: string; name: string; sup: string; connected: boolean; price: number; qty: number };

// Поставщики с активной связью (relationship) — определяет checkout-гейт (мок).
// В R1 заказ возможен только при active relationship; остальные позиции блокируются.
const CONNECTED_TOKENS = ["RODANS", "REATON", "SANITEX", "SALAS", "RĪGAS PIENA", "RIGAS PIENA", "COCA-COLA", "RUDYS"];
export const isSupplierConnected = (sup: string) => {
  const u = sup.toUpperCase();
  return CONNECTED_TOKENS.some((t) => u.includes(t));
};
// "€ 26.86" → 26.86
export const parsePrice = (s: string | number): number =>
  typeof s === "number" ? s : parseFloat(String(s).replace(/[^0-9.,]/g, "").replace(",", ".")) || 0;

type AddArg = { name: string; sup: string; price: string | number; connected?: boolean };
type Ctx = {
  items: CartItem[];
  count: number; // суммарное количество позиций (для счётчика в Topbar)
  add: (p: AddArg, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  removeKeys: (keys: string[]) => void;
};
const C = createContext<Ctx | null>(null);
export const useCart = () => useContext(C)!;
const KEY = "nexx_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") { setHydrated(true); return; }
    try { const raw = window.sessionStorage.getItem(KEY); if (raw) setItems(JSON.parse(raw)); } catch { /* ignore */ }
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.sessionStorage.setItem(KEY, JSON.stringify(items));
  }, [hydrated, items]);

  const add: Ctx["add"] = (p, qty = 1) => {
    const key = `${p.sup}::${p.name}`;
    const connected = p.connected ?? isSupplierConnected(p.sup);
    const price = parsePrice(p.price);
    setItems((prev) => {
      const ex = prev.find((x) => x.key === key);
      if (ex) return prev.map((x) => (x.key === key ? { ...x, qty: x.qty + qty } : x));
      return [...prev, { key, name: p.name, sup: p.sup, connected, price, qty }];
    });
  };
  const setQty: Ctx["setQty"] = (key, qty) =>
    setItems((prev) => (qty <= 0 ? prev.filter((x) => x.key !== key) : prev.map((x) => (x.key === key ? { ...x, qty } : x))));
  const remove: Ctx["remove"] = (key) => setItems((prev) => prev.filter((x) => x.key !== key));
  const removeKeys: Ctx["removeKeys"] = (keys) => setItems((prev) => prev.filter((x) => !keys.includes(x.key)));
  const clear = () => setItems([]);
  const count = items.reduce((s, x) => s + x.qty, 0);

  return <C.Provider value={{ items, count, add, setQty, remove, clear, removeKeys }}>{children}</C.Provider>;
}
