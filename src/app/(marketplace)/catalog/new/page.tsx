import { CatalogTabbar } from "@/components/chrome/CatalogTabbar";
import { CatalogSidebar } from "@/components/chrome/CatalogSidebar";
import Link from "next/link";
import { Badge, SectionHead } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
const SUP:[string,string,string][]=[["SIA Helsfud","напитки · дистрибуция","18 SKU"],["SIA JS HEIS","мясо · птица","42 SKU"],["SIA Gemoss","бакалея","60 SKU"],["SIA Lietas MD","расходники","30 SKU"],["SIA vinoga.lv","вино · алкоголь","120 SKU"],["SIA Take Seguna","овощи · фрукты","48 SKU"]];
export default function Page(){return(<>
  <HintBar ctx="Каталог · Новые поставщики" url="nexx.business/catalog/new" right="12 за 30 дней"/>
  <CatalogTabbar/>
  <div className="mx-auto flex max-w-shell"><CatalogSidebar/><div className="min-w-0 flex-1 px-6 py-6">
    <SectionHead eyebrow="новые на платформе · 30 дней" title="Новые поставщики · 12" link="Все →"/>
    <div className="grid grid-cols-3 gap-3">{SUP.map(([n,c,sku],i)=>(<Link key={i} href="/catalog/supplier" className="flex items-center gap-3 border border-line bg-paper p-4 hover:border-ink"><span className="flex h-10 w-10 items-center justify-center border border-line bg-paper-2 text-[13px] font-semibold">{n.replace('SIA ','').slice(0,2).toUpperCase()}</span><div className="min-w-0 flex-1"><div className="truncate text-[13px] font-semibold">{n}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{c}</div></div><Badge tone="edge">new</Badge></Link>))}</div>
  </div></div></>);}
