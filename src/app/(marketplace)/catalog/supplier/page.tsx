"use client";
import { useState } from "react";
import Link from "next/link";
import { Badge, StatusTag } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
import { CatalogSidebar } from "@/components/chrome/CatalogSidebar";
import { ConnectModal, type ConnectConfig } from "@/components/chrome/ConnectButton";
import { SUPPLIERS_BY_SLUG, GROUP_BY_SLUG, catName } from "@/lib/horeca";

const SUP = SUPPLIERS_BY_SLUG["reaton-food"];
const RATING = "4.8";
const CONN_CFG: ConnectConfig = {
  title: SUP.name,
  subtitle: "поставщик · " + SUP.categories.slice(0, 2).map((c) => catName(GROUP_BY_SLUG[c].name, "ru")).join(", "),
  fields: [
    { type: "select", label: "Ваша точка", options: ["Gobi Restaurant · Brīvības 152", "Все точки"] },
    { type: "multi", label: "Группы товаров", options: SUP.categories.map((c) => catName(GROUP_BY_SLUG[c].name, "ru")) },
    { type: "text", label: "Комментарий", placeholder: "необязательно" },
  ],
};
const supInitials = (name: string) => name.replace(/^(SIA|AS)\s+/i, "").slice(0, 2).toUpperCase();

// demo catalogue mapped onto the supplier's real category groups
type P = { n: string; g: string; price: string; tag: "popular" | "new" | "" };
const PRODS: P[] = [
  { n: "Свинина филейная", g: "meat", price: "€ 7.60", tag: "popular" },
  { n: "Курица филе охлаждённое", g: "meat", price: "€ 7.18", tag: "popular" },
  { n: "Индейка филе", g: "meat", price: "€ 12.30", tag: "" },
  { n: "Мука пшеничная 25кг", g: "grocery-dry", price: "€ 12.07", tag: "" },
  { n: "Рис басмати 5кг", g: "grocery-dry", price: "€ 13.40", tag: "new" },
  { n: "Паста орзо 5кг", g: "grocery-dry", price: "€ 9.80", tag: "" },
  { n: "Томаты черри", g: "vegetables-fruits", price: "€ 4.20", tag: "popular" },
  { n: "Авокадо Hass", g: "vegetables-fruits", price: "€ 2.80", tag: "" },
  { n: "Слоёное тесто заморозка", g: "bakery-frozen", price: "€ 5.90", tag: "new" },
  { n: "Круассан-заготовка", g: "bakery-frozen", price: "€ 0.85", tag: "popular" },
  { n: "Кофе в зёрнах 1кг", g: "hot-drinks", price: "€ 18.90", tag: "new" },
  { n: "Чай чёрный листовой", g: "hot-drinks", price: "€ 9.20", tag: "" },
];

const RATING_PARTS: [string, string][] = [
  ["Качество товара", "4.9"],
  ["Соблюдение сроков", "4.7"],
  ["Цена / условия", "4.6"],
  ["Отклик и поддержка", "4.8"],
];

function RatingHover() {
  return (
    <span className="group/rat relative inline-flex cursor-default items-center gap-1">
      <span className="mono text-[12.5px] font-semibold text-warn">★ {RATING}</span>
      <span className="mono text-[10px] text-ink-4">/ 5</span>
      <span className="pointer-events-none absolute left-0 top-full z-30 mt-1.5 hidden w-[244px] border border-line bg-paper p-3.5 text-left shadow-[0_8px_24px_rgba(10,10,12,0.16)] group-hover/rat:block">
        <span className="mono mb-2.5 block text-[9px] uppercase tracking-[0.06em] text-ink-4">рейтинг поставщика · 128 отзывов</span>
        {RATING_PARTS.map(([k, v]) => (
          <span key={k} className="mb-2 flex items-center gap-2 text-[11px]">
            <span className="flex-1 text-ink-3">{k}</span>
            <span className="inline-block h-1.5 w-[64px] bg-paper-3"><span className="block h-full bg-warn" style={{ width: `${(parseFloat(v) / 5) * 100}%` }} /></span>
            <span className="mono w-7 text-right font-semibold">{v}</span>
          </span>
        ))}
        <span className="mono mt-1 block border-t border-line pt-2 text-[9px] uppercase tracking-[0.04em] text-ink-4">★ {RATING} средневзвешенный · обновлён еженедельно</span>
      </span>
    </span>
  );
}

const TABS: { id: "all" | "popular" | "new"; label: string }[] = [
  { id: "all", label: "все товары" },
  { id: "popular", label: "популярные" },
  { id: "new", label: "новые" },
];

export default function Page() {
  const [tab, setTab] = useState<"all" | "popular" | "new">("all");
  const [cat, setCat] = useState<string | null>(null);
  const [modal, setModal] = useState<null | "manage" | "message">(null);
  const [connected, setConnected] = useState(true); // активная связь = R1-гейт на цены/заказ (US-SCARD)
  const [connOpen, setConnOpen] = useState(false);

  let items = PRODS;
  if (tab !== "all") items = items.filter((p) => p.tag === tab);
  if (cat) items = items.filter((p) => p.g === cat);

  const title = tab === "all" ? "Все товары" : tab === "popular" ? "Популярные товары" : "Новинки";

  return (
    <>
      <HintBar ctx="Каталог · Поставщик" url="nexx.business/catalog/s/reaton-food" right={`${SUP.name} · ${connected ? "подключён" : "не подключён"}`} />
      <ConnectModal open={connOpen} onClose={() => setConnOpen(false)} config={CONN_CFG} />
      {/* демо-переключатель состояния связи (US-SCARD: с активной связью видны цены/заказ; без — превью) */}
      <div className="mono flex items-center gap-2 border-b border-line bg-paper-2 px-6 py-1.5 text-[10px] uppercase tracking-[0.06em] text-ink-4">
        предпросмотр состояния связи:
        <button onClick={() => setConnected(true)} className={`btn-fx border px-2 py-[2px] ${connected ? "border-ink bg-ink text-paper" : "border-line text-ink-4"}`}>подключён</button>
        <button onClick={() => setConnected(false)} className={`btn-fx border px-2 py-[2px] ${!connected ? "border-ink bg-ink text-paper" : "border-line text-ink-4"}`}>не подключён</button>
      </div>
      <div className="mx-auto flex max-w-shell">
        <CatalogSidebar />
        <div className="min-w-0 flex-1 px-6 py-6">
        <Link href="/companies/suppliers" className="mono mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-ink-4 hover:text-ink">← к поставщикам</Link>

        {/* header */}
        <div className="flex items-start gap-5 border border-line bg-paper p-6">
          <span className="mono flex h-16 w-16 items-center justify-center bg-pos-soft text-[20px] font-semibold text-pos">{supInitials(SUP.name)}</span>
          <div className="min-w-0 flex-1">
            <div className="mb-1.5 flex flex-wrap items-center gap-3">
              <h1 className="text-[24px] font-medium tracking-[-0.02em]">{SUP.name}</h1>
              {connected ? <StatusTag tone="pos">подключён</StatusTag> : <StatusTag tone="warn">не подключён</StatusTag>}
              {SUP.verified && <StatusTag tone="edge">verified</StatusTag>}
              <RatingHover />
            </div>
            <div className="mono flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.05em]">
              <span className="font-semibold text-pos">поставщик</span>
              <span className="text-line-3">·</span>
              {SUP.categories.map((c, i) => (
                <span key={c} className="flex items-center gap-2">
                  {i > 0 && <span className="text-line-3">·</span>}
                  <button onClick={() => { setCat(c); setTab("all"); }} className={`hover:text-edge hover:underline ${cat === c ? "text-edge" : "text-ink-4"}`}>{catName(GROUP_BY_SLUG[c].name, "ru")}</button>
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-shrink-0 items-center gap-2">
            {connected ? (
              <>
                <button onClick={() => setModal("message")} className="border border-line-2 px-4 py-2.5 text-[13px] font-medium hover:border-ink">Написать поставщику</button>
                <button onClick={() => setModal("manage")} className="bg-ink px-4 py-2.5 text-[13px] font-semibold text-paper hover:bg-edge">Управлять подключением</button>
              </>
            ) : (
              <button onClick={() => setConnOpen(true)} className="bg-ink px-4 py-2.5 text-[13px] font-semibold text-paper hover:bg-edge">Запросить подключение</button>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-[1fr_300px] gap-5">
          <div>
            {!connected && (
              <div className="mb-4 flex items-center justify-between gap-3 border border-warn bg-warn-soft px-4 py-3">
                <span className="mono text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">превью каталога · цены и оформление заказа доступны после подключения к поставщику</span>
                <button onClick={() => setConnOpen(true)} className="mono shrink-0 bg-ink px-3 py-1.5 text-[10px] uppercase tracking-[0.04em] text-paper hover:bg-edge">Запросить подключение →</button>
              </div>
            )}
            {/* КАТАЛОГ КОМПАНИИ · tabs */}
            <div className="mb-3.5 flex flex-wrap items-end justify-between gap-2 border-b border-line pb-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mono text-[10px] uppercase tracking-[0.12em] text-ink-4">Каталог компании</span>
                <span className="text-ink-5">·</span>
                {TABS.map((t) => (
                  <button key={t.id} onClick={() => setTab(t.id)} className={`mono px-2 py-[3px] text-[10px] uppercase tracking-[0.06em] ${tab === t.id ? "border border-ink bg-ink text-paper" : "border border-line text-ink-4 hover:border-ink"}`}>{t.label}</button>
                ))}
                {cat && (
                  <button onClick={() => setCat(null)} className="mono flex items-center gap-1 border border-edge bg-edge-soft px-2 py-[3px] text-[10px] uppercase tracking-[0.06em] text-edge">{catName(GROUP_BY_SLUG[cat].name, "ru")} ✕</button>
                )}
              </div>
              <span className="mono text-[10px] uppercase tracking-[0.05em] text-ink-4">{items.length} SKU</span>
            </div>
            <div className="mb-3 text-[18px] font-medium tracking-[-0.015em]">{title}{cat ? ` · ${catName(GROUP_BY_SLUG[cat].name, "ru")}` : ""}</div>

            {items.length > 0 ? (
              <div className="grid grid-cols-3 gap-3">
                {items.map((p, i) => (
                  <Link key={i} href="/catalog/product" className="group block border border-line bg-paper pb-3 hover:border-ink">
                    <div className="relative flex h-[110px] items-center justify-center bg-paper-2">
                      {p.tag === "new" && <span className="mono absolute right-0 top-0 bg-edge px-1.5 py-0.5 text-[9px] uppercase tracking-[0.06em] text-paper">new</span>}
                      <span className="mono text-[9px] tracking-[0.1em] text-ink-5">PRODUCT</span>
                    </div>
                    <button onClick={(e) => { e.preventDefault(); setCat(p.g); setTab("all"); }} className="mono mx-3 mb-1 mt-2.5 block w-fit text-[8px] uppercase tracking-[0.05em] text-edge hover:underline">{catName(GROUP_BY_SLUG[p.g].name, "ru")}</button>
                    <div className="mx-3 mb-2 min-h-[32px] text-[12.5px] font-semibold leading-tight">{p.n}</div>
                    {connected ? (
                      <div className="mono mx-3 text-[14px] font-semibold">{p.price}<span className="text-[9px] text-ink-4">/шт</span></div>
                    ) : (
                      <div className="mono mx-3 text-[10px] uppercase tracking-[0.04em] text-ink-4">цена после подключения</div>
                    )}
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">в этом фильтре нет товаров</div>
            )}
          </div>

          {/* о поставщике */}
          <div className="h-fit border border-line bg-paper">
            <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">о поставщике</div>
            {([
              ["Рег. номер", SUP.regNumber ?? "—"],
              ["Адрес", SUP.legalAddress ?? "—"],
              ["Город", SUP.legalCity ?? "—"],
              ["Сайт", SUP.website ? SUP.website.replace(/^https?:\/\//, "") : "—"],
              ["E-mail", SUP.publicEmail ?? "—"],
              ["EDI", SUP.edi.join(" · ") || "—"],
              ["ERP", SUP.erp ?? "—"],
              ["Tier", `tier ${SUP.tier}`],
              ["Рейтинг", `★ ${RATING} / 5`],
            ] as [string, string][]).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 border-b border-line px-4 py-2.5 text-[12px] last:border-b-0">
                <span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span>
                <span className="truncate text-right font-medium">{v}</span>
              </div>
            ))}
            <div className="border-t border-line p-3">
              {connected ? (
                <button onClick={() => setModal("manage")} className="block w-full bg-ink py-2.5 text-center text-[12px] font-semibold text-paper hover:bg-edge">Управлять подключением</button>
              ) : (
                <button onClick={() => setConnOpen(true)} className="block w-full bg-ink py-2.5 text-center text-[12px] font-semibold text-paper hover:bg-edge">Запросить подключение</button>
              )}
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* modals */}
      {modal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/40 p-4" onClick={() => setModal(null)}>
          <div className="w-[460px] border border-line bg-paper" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between border-b border-line px-6 py-4">
              <div>
                <div className="mono mb-1 text-[10px] uppercase tracking-[0.1em] text-ink-4">{modal === "manage" ? "управление подключением" : "сообщение поставщику"}</div>
                <div className="text-[16px] font-semibold tracking-[-0.02em]">{SUP.name}</div>
              </div>
              <button onClick={() => setModal(null)} className="mono text-[16px] text-ink-4 hover:text-ink">✕</button>
            </div>
            {modal === "manage" ? (
              <div className="px-6 py-5">
                <div className="mb-4 flex items-center gap-2 border border-pos bg-pos-soft px-3 py-2.5"><Badge tone="pos">подключение активно</Badge><span className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">с 2024 · автопродление</span></div>
                <div className="space-y-2">
                  {["Изменить условия подключения", "Настроить точки доставки", "Приостановить заказы", "Отключить поставщика"].map((a, i) => (
                    <button key={a} className={`flex w-full items-center justify-between border px-3.5 py-2.5 text-left text-[12.5px] hover:border-ink ${i === 3 ? "border-line text-neg" : "border-line"}`}>{a}<span className="mono text-ink-4">→</span></button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="px-6 py-5">
                <label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">Тема</label>
                <div className="mb-3 mt-1.5 flex items-center justify-between border border-line bg-paper px-3 py-2.5 text-[13px]"><span className="text-ink-4">Запрос прайс-листа</span><span className="mono text-ink-4">⌄</span></div>
                <label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">Сообщение</label>
                <textarea rows={4} placeholder="Здравствуйте! Интересует актуальный прайс по группе…" className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" />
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
