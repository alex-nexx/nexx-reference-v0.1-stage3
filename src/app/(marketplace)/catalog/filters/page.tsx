import { Badge, SectionHead } from "@/components/ui";
import { CatalogTabbar } from "@/components/chrome/CatalogTabbar";
import { CatalogSidebar } from "@/components/chrome/CatalogSidebar";
import { HintBar } from "@/components/chrome/ScreenNav";

const PRODS = [["SIA REATON FOOD", "Говядина филе охлаждённое", "€ 18.40"], ["SIA RODANS", "Говядина рибай dry-aged", "€ 32.50"], ["SIA Vitulus", "Говядина вырезка", "€ 28.90"], ["SIA REATON FOOD", "Говядина лопатка", "€ 12.40"]];

export default function Page() {
  return (
    <>
      <HintBar ctx="Каталог · Фильтры активны · C1" url="nexx.business/catalog?cat=beef" right="фильтр · говядина" />
      <CatalogTabbar />
      <div className="mx-auto flex max-w-shell">
        <CatalogSidebar activeSub="Говядина"/>
        <div className="px-6 py-6">
          <h1 className="text-[22px] font-medium tracking-[-0.02em]">Говядина</h1>
          <div className="mono mb-3 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">340 товаров · 18 поставщиков</div>
          <div className="mb-5 flex items-center gap-2"><span className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">активные фильтры:</span><Badge tone="ink">говядина ×</Badge><Badge tone="ink">в наличии ×</Badge><Badge tone="ink">local latvia ×</Badge><span className="mono cursor-pointer text-[10px] uppercase tracking-[0.06em] text-edge">сбросить всё</span></div>
          <SectionHead eyebrow="результаты фильтра" title="Говядина · 340" link="Сортировка: цена ↑ →" />
          <div className="grid grid-cols-4 gap-3">
            {PRODS.map(([sup, name, price], i) => (
              <div key={i} className="border border-line bg-paper pb-3 hover:border-ink">
                <div className="flex h-[120px] items-center justify-center bg-paper-2"><span className="mono text-[9px] tracking-[0.1em] text-ink-5">PRODUCT</span></div>
                <div className="mono mx-3.5 mb-1 mt-3 text-[9px] uppercase tracking-[0.05em] text-ink-4">{sup}</div>
                <div className="mx-3.5 mb-2.5 min-h-[34px] text-[13px] font-semibold leading-tight">{name}</div>
                <div className="mx-3.5 flex items-center justify-between"><span className="mono text-[15px] font-semibold">{price}<span className="text-[9px] text-ink-4">/кг</span></span><button className="h-7 w-7 border border-line-2 text-[15px] hover:bg-ink hover:text-paper">+</button></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
