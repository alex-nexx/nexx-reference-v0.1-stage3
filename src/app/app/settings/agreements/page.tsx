"use client";
import { useState } from "react";
import Link from "next/link";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
import { Picker } from "@/components/ui/Picker";
import { useMode } from "@/components/chrome/ModeContext";

// E-Agreement = базовый договор = основа заказа. Экран mode-aware:
// · supplier — договоры С ПОКУПАТЕЛЯМИ, сгруппированы по версии/группе, таблица + правка;
// · buyer — договоры с поставщиками (раскрытие условий).

export default function Page() {
  const { mode } = useMode();
  return mode === "supplier" ? <SupplierView /> : <BuyerView />;
}

/* ───────────────── SUPPLIER: договоры по покупателям ───────────────── */
type Ver = { id: string; group: string; priceList: string; payment: string; minOrder: string };
const VERSIONS: Ver[] = [
  { id: "net", group: "Сети / крупные клиенты", priceList: "Персональный −5%", payment: "Отсрочка 30 дней", minOrder: "€ 500" },
  { id: "std", group: "База / стандарт", priceList: "Базовый", payment: "Отсрочка 14 дней", minOrder: "€ 150" },
  { id: "new", group: "Новые / мелкие клиенты", priceList: "Базовый +5%", payment: "Предоплата 50%", minOrder: "€ 150" },
];
type Buyer = { id: number; name: string; group: string; status: "active" | "pending"; since: string };
const BUYERS: Buyer[] = [
  { id: 1, name: "Gobi Restaurant", group: "net", status: "active", since: "12 июн 2026" },
  { id: 2, name: "SIA Catering Pro", group: "net", status: "active", since: "08 июн 2026" },
  { id: 3, name: "Sunset Beach Cafe", group: "std", status: "active", since: "01 июн 2026" },
  { id: 4, name: "SIA HoReCa Express", group: "std", status: "active", since: "20 мая 2026" },
  { id: 5, name: "SIA Vegstop", group: "new", status: "active", since: "15 июн 2026" },
  { id: 6, name: "SIA Coffee Lab", group: "new", status: "pending", since: "—" },
];

function SupplierView() {
  const [buyers, setBuyers] = useState<Buyer[]>(BUYERS);
  const setGroup = (id: number, group: string) => setBuyers((b) => b.map((x) => (x.id === id ? { ...x, group } : x)));
  const setStatus = (id: number, status: Buyer["status"]) => setBuyers((b) => b.map((x) => (x.id === id ? { ...x, status } : x)));
  const statusOpts = [{ value: "active", label: "активен" }, { value: "pending", label: "ожидает" }];
  const groupOpts = VERSIONS.map((vv) => ({ value: vv.id, label: vv.group }));

  return (
    <>
      <HintBar ctx="Настройки · E-Agreements · покупатели" url="app.nexx.business/settings/agreements" right="supplier mode · договоры" />
      <div className="mx-auto max-w-[900px] px-6 py-6">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">E-Agreements · договоры с покупателями</h1>
        <div className="mono mb-4 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">покупатели сгруппированы по версии договора · условия версий — в <Link href="/app/sales/terms" className="text-edge hover:underline">условиях договора →</Link></div>

        <div className="space-y-5">
          {VERSIONS.map((v) => {
            const rows = buyers.filter((b) => b.group === v.id);
            return (
              <div key={v.id} className="border border-line bg-paper">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-paper-2 px-4 py-2.5">
                  <span className="text-[13px] font-semibold">{v.group}</span>
                  <div className="mono flex flex-wrap gap-x-4 gap-y-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">
                    <span>прайс: <span className="text-ink-3">{v.priceList}</span></span>
                    <span>оплата: <span className="text-ink-3">{v.payment}</span></span>
                    <span>мин: <span className="text-ink-3">{v.minOrder}</span></span>
                    <span>покупателей: <span className="text-ink">{rows.length}</span></span>
                  </div>
                </div>
                {rows.length === 0 ? (
                  <div className="mono px-4 py-4 text-[10px] uppercase tracking-[0.05em] text-ink-5">нет покупателей в этой группе</div>
                ) : (
                  <>
                    <div className="mono grid grid-cols-[1fr_130px_120px_180px_36px] gap-2 border-b border-line px-4 py-2 text-[9px] uppercase tracking-[0.06em] text-ink-4">
                      <span>Покупатель</span><span>Подключён</span><span>Статус</span><span>Группа / версия</span><span></span>
                    </div>
                    {rows.map((b) => (
                      <div key={b.id} className="grid grid-cols-[1fr_130px_120px_180px_36px] items-center gap-2 border-b border-line px-4 py-2.5 text-[12.5px] last:border-b-0 hover:bg-paper-2">
                        <span className="truncate font-medium">{b.name}</span>
                        <span className="mono text-[11px] text-ink-4">{b.since}</span>
                        <Picker compact options={statusOpts} value={b.status} onChange={(v) => setStatus(b.id, v as Buyer["status"])} />
                        <Picker compact options={groupOpts} value={b.group} onChange={(v) => setGroup(b.id, v)} />
                        <button title="договор" className="mono text-[12px] text-ink-4 hover:text-ink">↗</button>
                      </div>
                    ))}
                  </>
                )}
              </div>
            );
          })}
        </div>
        <p className="mono mt-4 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">смена группы у покупателя меняет его прайс-лист и условия (наследуются из версии договора) · базовый e-agreement формируется при подтверждении связи в <Link href="/app/sales/requests" className="text-edge hover:underline">запросах →</Link></p>
      </div>
    </>
  );
}

/* ───────────────── BUYER: договоры — поставщики (товары) и провайдеры услуг (разделены) ───────────────── */
type Tier = { from: string; pct: string };
type GoodsTerms = { kind: "goods"; delivery: string; minOrder: string; volume: string; payment: string; priceList: string; discount: Tier[] };
type SvcTerms = { kind: "service"; model: string; rate: string; payment: string; sla: string };
type Agreement = { id: string; party: string; role: string; status: "active" | "pending"; signed: string; terms: GoodsTerms | SvcTerms };
const STD: GoodsTerms = {
  kind: "goods", delivery: "2 рабочих дня", minOrder: "€ 150", volume: "€ 5,000+ / мес (план)", payment: "отсрочка 14 дней", priceList: "Базовый",
  discount: [{ from: "€ 3,000", pct: "3%" }, { from: "€ 5,000", pct: "5%" }, { from: "€ 10,000", pct: "8%" }],
};
const SEED: Agreement[] = [
  { id: "EA-0192", party: "SIA REATON FOOD", role: "поставщик · мясо · рыба", status: "active", signed: "12 июн 2026", terms: STD },
  { id: "EA-0188", party: "SIA SANITEX", role: "поставщик · бакалея", status: "active", signed: "08 июн 2026", terms: { ...STD, payment: "по факту поставки", minOrder: "€ 200", priceList: "Персональный −5%", discount: [{ from: "€ 5,000", pct: "4%" }, { from: "€ 10,000", pct: "7%" }] } },
  { id: "EA-0205", party: "SIA RODANS", role: "поставщик · мясо", status: "pending", signed: "—", terms: { ...STD, payment: "предоплата 50%" } },
  { id: "EA-0177", party: "ITHS", role: "провайдер услуг · IT · AI · POS", status: "active", signed: "03 июн 2026", terms: { kind: "service", model: "проект + подписка", rate: "от € 60/час · RestoAudit от € 49/мес", payment: "по акту / ежемесячно", sla: "ответ 4 ч" } },
  { id: "EA-0171", party: "SIA BalticAccount", role: "провайдер услуг · бухгалтерия", status: "active", signed: "28 мая 2026", terms: { kind: "service", model: "абонемент", rate: "от € 280/мес", payment: "ежемесячно", sla: "—" } },
];
const Row = ({ k, v }: { k: string; v: React.ReactNode }) => (
  <div className="flex justify-between gap-3 border-b border-line px-4 py-2.5 text-[12.5px] last:border-b-0"><span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span><span className="text-right font-medium">{v}</span></div>
);

function BuyerView() {
  const [open, setOpen] = useState<string | null>("EA-0192");
  const goods = SEED.filter((a) => a.terms.kind === "goods");
  const services = SEED.filter((a) => a.terms.kind === "service");

  const card = (a: Agreement) => {
    const isOpen = open === a.id;
    return (
      <div key={a.id} className={`border bg-paper ${isOpen ? "border-ink" : "border-line"}`}>
        <button onClick={() => setOpen(isOpen ? null : a.id)} className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-paper-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2"><span className="text-[13px] font-semibold">{a.party}</span><span className="mono text-[9px] uppercase tracking-[0.04em] text-ink-5">{a.id}</span></div>
            <div className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">{a.role} · оплата: {a.terms.payment}</div>
          </div>
          <div className="flex flex-shrink-0 items-center gap-2">
            <StatusTag tone={a.status === "active" ? "pos" : "warn"}>{a.status === "active" ? "активен" : "ожидает подписи"}</StatusTag>
            <span className="mono text-[11px] text-ink-4">{isOpen ? "▴" : "▾"}</span>
          </div>
        </button>
        {isOpen && (
          <div className="border-t border-line">
            {a.terms.kind === "goods" ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2">
                  <div className="border-line sm:border-r">
                    <Row k="Срок поставки" v={a.terms.delivery} />
                    <Row k="Минимальный заказ" v={a.terms.minOrder} />
                    <Row k="Объём закупок" v={a.terms.volume} />
                  </div>
                  <div>
                    <Row k="Условия оплаты" v={<span className="text-edge">{a.terms.payment}</span>} />
                    <Row k="Прайс-лист" v={<Link href="/app/sales/prices" className="text-edge hover:underline">{a.terms.priceList} →</Link>} />
                    <Row k="Статус / подписан" v={a.status === "active" ? a.signed : "ожидает"} />
                  </div>
                </div>
                <div className="border-t border-line px-4 py-3">
                  <div className="mono mb-2 text-[9.5px] uppercase tracking-[0.06em] text-ink-4">динамическая скидка · от объёма закупок / мес</div>
                  <div className="flex flex-wrap gap-1.5">
                    {a.terms.discount.map((t) => (
                      <span key={t.from} className="mono border border-line bg-paper-2 px-2.5 py-1 text-[10.5px] text-ink-3">{t.from} → <span className="font-semibold text-pos">−{t.pct}</span></span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="border-line sm:border-r">
                  <Row k="Модель работы" v={a.terms.model} />
                  <Row k="Тариф / ставка" v={a.terms.rate} />
                </div>
                <div>
                  <Row k="Условия оплаты" v={<span className="text-edge">{a.terms.payment}</span>} />
                  <Row k="SLA / срок" v={a.terms.sla} />
                  <Row k="Статус / подписан" v={a.status === "active" ? a.signed : "ожидает"} />
                </div>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-line bg-paper-2 px-4 py-2.5">
              <span className="mono text-[9px] uppercase tracking-[0.04em] text-ink-5">{a.terms.kind === "goods" ? "условия заказа берутся из этого договора" : "условия услуги берутся из этого договора"}</span>
              {a.status === "pending"
                ? <span className="mono text-[10px] uppercase tracking-[0.04em] text-warn">ожидает подтверждения</span>
                : <span className="mono text-[10px] uppercase tracking-[0.04em] text-pos">✓ {a.terms.kind === "goods" ? "можно оформлять заказы" : "можно заказывать услуги"}</span>}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <HintBar ctx="Настройки · E-Agreements · E5" url="app.nexx.business/settings/agreements" right="договор = основа заказа" />
      <div className="mx-auto max-w-[820px] px-6 py-6">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">E-Agreements · договоры подключения</h1>
        <div className="mono mb-4 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">базовый договор создаётся при подтверждении связи · из него берутся условия заказа · поставщики товаров и провайдеры услуг — раздельно</div>
        <div className="mono mb-5 border-l-2 border-ai pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">
          R1: стандартный шаблон условий · подпись кнопкой / по email-ссылке.<br />
          На пилоте набор условий расширим · в будущем — <span className="text-ai">smart-contract с автовыполнением</span> (Smart-ID / e-paraksts — Phase 2).
        </div>

        {/* Поставщики · товары */}
        <div className="mono mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-ink-4"><span>поставщики · товары · {goods.length}</span><span>активных: {goods.filter((a) => a.status === "active").length}</span></div>
        <div className="space-y-2">{goods.map(card)}</div>

        {/* Провайдеры услуг */}
        <div className="mono mb-2 mt-6 flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-svc"><span>провайдеры услуг · {services.length}</span><span>активных: {services.filter((a) => a.status === "active").length}</span></div>
        <div className="space-y-2">{services.map(card)}</div>

        <p className="mono mt-4 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">базовый e-agreement формируется автоматически при подтверждении связи (<Link href="/app/sales/requests" className="text-edge hover:underline">запросы на подключение →</Link>)</p>
      </div>
    </>
  );
}
