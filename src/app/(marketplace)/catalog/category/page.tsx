import { CatalogTabbar } from "@/components/chrome/CatalogTabbar";
import { CatalogSidebar } from "@/components/chrome/CatalogSidebar";
import { ProductGrid, type Prod } from "@/components/chrome/ProductGrid";
import { SectionHead, Badge } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
import Link from "next/link";
const PRODS:Prod[]=[{sup:"SIA REATON FOOD",name:"Говядина филе охлаждённое",price:"€ 18.40"},{sup:"SIA RODANS",name:"Говядина рибай dry-aged",price:"€ 32.50"},{sup:"SIA Vitulus",name:"Телятина корейка",price:"€ 26.80"},{sup:"SIA REATON FOOD",name:"Говядина лопатка",price:"€ 12.40"},{sup:"SIA RODANS",name:"Говядина вырезка",price:"€ 28.90"},{sup:"SIA Vitulus",name:"Телятина голяшка",price:"€ 14.20"}];
export default function Page(){return(<>
  <HintBar ctx="Каталог · Подгруппа · Говядина" url="nexx.business/catalog?cat=beef" right="фильтр · говядина"/>
  <CatalogTabbar crumb="Каталог товаров"/>
  <div className="mx-auto flex max-w-shell"><CatalogSidebar activeSub="Говядина"/><div className="min-w-0 flex-1 px-6 py-6">
    <div className="mono mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.05em] text-ink-4"><span>Мясо и морепродукты</span><span className="text-line-3">/</span><span className="text-ink">Говядина</span></div>
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Говядина</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">340 товаров · 18 поставщиков</div>
    <div className="mb-6 grid grid-cols-2 gap-3">
      <Link href="/catalog/promo" className="flex items-center justify-between border border-promo bg-promo-soft px-4 py-3"><span className="mono text-[11px] font-semibold uppercase tracking-[0.06em] text-promo">● Акции в категории · 6</span><span className="mono text-[11px] text-promo">Все акции →</span></Link>
      <Link href="/lots/mine" className="flex items-center justify-between border border-lot bg-lot-soft px-4 py-3"><span className="mono text-[11px] font-semibold uppercase tracking-[0.06em] text-lot">● Лоты в категории · 2</span><span className="mono text-[11px] text-lot">Все лоты →</span></Link>
    </div>
    <SectionHead eyebrow="товары подгруппы" title="Говядина · 340"/>
    <ProductGrid products={PRODS}/>
  </div></div></>);}
