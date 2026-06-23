"use client";
import { useState } from "react";
import Link from "next/link";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
import { useCart, type CartItem } from "@/components/chrome/CartContext";
import { ConnectModal, type ConnectConfig } from "@/components/chrome/ConnectButton";
import { Picker } from "@/components/ui/Picker";

const VAT = 0.21;
const eur = (n: number) => "€ " + n.toFixed(2);
// Структурные единицы компании (точки доставки). Пилот: 2 ресторана + центральный склад.
const UNITS = ["Gobi Restaurant · Brīvības 152", "Gobi Bistro · Tērbatas 5", "Центральный склад · Katlakalna 11"];
const connCfg = (name: string): ConnectConfig => ({
  title: name,
  subtitle: "поставщик",
  fields: [
    { type: "select", label: "Ваша точка", options: ["Gobi Restaurant · Brīvības 152", "Все точки"] },
    { type: "text", label: "Комментарий", placeholder: "необязательно" },
  ],
});

export default function Page() {
  const { items, setQty, remove, removeKeys } = useCart();
  const [connFor, setConnFor] = useState<string | null>(null);
  const [unit, setUnit] = useState(UNITS[0]); // точка доставки / структурная единица
  const [done, setDone] = useState<{ orders: number; total: number; unit: string } | null>(null);

  // группировка по поставщику
  const map = new Map<string, CartItem[]>();
  for (const it of items) { const g = map.get(it.sup) ?? []; g.push(it); map.set(it.sup, g); }
  const groups = [...map.entries()].map(([sup, its]) => ({
    sup,
    connected: its[0].connected,
    items: its,
    subtotal: its.reduce((s, x) => s + x.price * x.qty, 0),
  }));
  const connectedGroups = groups.filter((g) => g.connected);
  const blockedGroups = groups.filter((g) => !g.connected);
  const net = connectedGroups.reduce((s, g) => s + g.subtotal, 0);
  const vat = net * VAT;
  const total = net + vat;
  const totalQty = items.reduce((s, x) => s + x.qty, 0);

  const checkout = () => {
    if (!connectedGroups.length) return;
    removeKeys(connectedGroups.flatMap((g) => g.items.map((i) => i.key)));
    setDone({ orders: connectedGroups.length, total, unit });
  };

  // ── экран результата ──
  if (done) {
    return (
      <>
        <HintBar ctx="Корзина · оформление" url="nexx.business/cart" right="заказ создан" />
        <div className="mx-auto max-w-[560px] px-6 py-16 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center bg-pos text-[26px] text-paper">✓</div>
          <h1 className="text-[24px] font-medium tracking-[-0.02em]">Создано заказов: {done.orders}</h1>
          <p className="mono mx-auto mt-3 max-w-[420px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">заказ разбит по поставщикам — по одному на каждого · сумма {eur(done.total)} · доставка в <span className="text-ink-3">{done.unit}</span> · корзина очищена</p>
          <div className="mt-7 flex justify-center gap-2">
            <Link href="/app/procurement/orders" className="btn-fx bg-ink px-5 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Мои заказы →</Link>
            <Link href="/catalog" className="btn-fx border border-line-2 px-5 py-2.5 text-[12.5px] font-medium hover:border-ink">В каталог</Link>
          </div>
        </div>
      </>
    );
  }

  // ── пустая корзина ──
  if (!items.length) {
    return (
      <>
        <HintBar ctx="Корзина · C3" url="nexx.business/cart" right="пусто" />
        <div className="mx-auto max-w-[560px] px-6 py-16 text-center">
          <div className="mono mx-auto mb-4 flex h-14 w-14 items-center justify-center border border-line text-[18px] text-ink-4">0</div>
          <h1 className="text-[22px] font-medium tracking-[-0.02em]">Корзина пуста</h1>
          <p className="mono mx-auto mt-2 max-w-[340px] text-[11px] uppercase tracking-[0.04em] text-ink-4">добавьте товары из каталога кнопкой «+» на карточке</p>
          <Link href="/catalog" className="btn-fx mt-6 inline-flex bg-ink px-5 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Перейти в каталог →</Link>
        </div>
      </>
    );
  }

  // ── корзина ──
  return (
    <>
      <HintBar ctx="Корзина · C3" url="nexx.business/cart" right={`${totalQty} поз. · ${groups.length} пост.`} />
      <ConnectModal open={!!connFor} onClose={() => setConnFor(null)} config={connCfg(connFor ?? "")} />
      <div className="mx-auto grid max-w-shell grid-cols-[1fr_360px] gap-8 px-6 py-8">
        <div>
          <h1 className="mb-5 text-[24px] font-medium tracking-[-0.02em]">Корзина · {totalQty} поз.</h1>
          <div className="space-y-5">
            {groups.map((g) => (
              <div key={g.sup} className={`border ${g.connected ? "border-line" : "border-warn"}`}>
                <div className={`flex items-center justify-between gap-3 border-b px-4 py-2.5 ${g.connected ? "border-line bg-paper-2" : "border-warn bg-warn-soft"}`}>
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-semibold">{g.sup}</span>
                    {g.connected ? <StatusTag tone="pos">связь активна</StatusTag> : <StatusTag tone="warn">не подключён</StatusTag>}
                  </div>
                  {g.connected ? (
                    <span className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">{g.items.length} поз. · {eur(g.subtotal)}</span>
                  ) : (
                    <button onClick={() => setConnFor(g.sup)} className="mono text-[10px] uppercase tracking-[0.04em] text-edge hover:underline">Запросить подключение →</button>
                  )}
                </div>
                {!g.connected && (
                  <div className="mono border-b border-warn bg-warn-soft px-4 py-2 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">нет активной связи — позиции не войдут в заказ, пока поставщик не подтвердит подключение</div>
                )}
                {g.items.map((it) => (
                  <div key={it.key} className={`flex items-center gap-4 border-b border-line px-4 py-3 last:border-b-0 ${g.connected ? "" : "opacity-60"}`}>
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center bg-paper-2"><span className="mono text-[8px] text-ink-5">IMG</span></div>
                    <div className="min-w-0 flex-1"><div className="text-[13px] font-semibold">{it.name}</div><div className="mono text-[10px] uppercase text-ink-4">{eur(it.price)} / ед</div></div>
                    <div className="flex items-center border border-line">
                      <button onClick={() => setQty(it.key, it.qty - 1)} className="px-2 py-1 hover:bg-paper-2">−</button>
                      <span className="mono px-3 text-[12px]">{it.qty}</span>
                      <button onClick={() => setQty(it.key, it.qty + 1)} className="px-2 py-1 hover:bg-paper-2">+</button>
                    </div>
                    <span className="mono w-20 text-right text-[14px] font-semibold">{eur(it.price * it.qty)}</span>
                    <button onClick={() => remove(it.key)} className="mono text-[12px] text-ink-4 hover:text-neg" title="Удалить">✕</button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="h-fit border border-line p-5">
          <div className="mono mb-4 text-[10px] uppercase tracking-[0.1em] text-ink-4">итого · к заказу</div>
          {/* структурная единица / точка доставки */}
          <div className="mb-4">
            <div className="mono mb-1.5 text-[10px] uppercase tracking-[0.06em] text-ink-4">Доставка в · структурная единица</div>
            <Picker options={UNITS} value={unit} onChange={setUnit} />
            <p className="mono mt-1 text-[9px] uppercase tracking-[0.04em] text-ink-5">заказы этого оформления уйдут на выбранную точку · для другой точки оформите отдельно</p>
          </div>
          {[["Сумма без НДС", eur(net)], ["НДС 21%", eur(vat)], ["Доставка", "бесплатно"]].map(([k, v]) => (
            <div key={k} className="mb-2 flex justify-between text-[12.5px]"><span className="text-ink-4">{k}</span><span className="mono">{v}</span></div>
          ))}
          <div className="mb-4 mt-3 flex justify-between border-t border-line pt-3"><span className="font-semibold">К оплате</span><span className="mono text-[18px] font-semibold">{eur(total)}</span></div>
          <div className="mono mb-3 border border-line bg-paper-2 px-3 py-2 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">будет создано <span className="text-ink">{connectedGroups.length}</span> {connectedGroups.length === 1 ? "заказ" : "заказа(ов)"} — по одному на поставщика · доставка в <span className="text-ink">{unit.split(" · ")[0]}</span></div>
          {blockedGroups.length > 0 && (
            <div className="mono mb-3 border-l-2 border-warn pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-warn">{blockedGroups.length} пост. без связи — позиции не войдут в заказ</div>
          )}
          <button onClick={checkout} disabled={!connectedGroups.length} className={`btn-fx w-full py-2.5 text-center text-[12.5px] font-semibold ${connectedGroups.length ? "bg-ink text-paper hover:bg-edge" : "cursor-not-allowed border border-line text-ink-5"}`}>Оформить заказ</button>
          <p className="mono mt-3 text-center text-[10px] uppercase tracking-[0.04em] text-ink-4">оформление доступно для подключённых поставщиков</p>
        </div>
      </div>
    </>
  );
}
