"use client";
import { Badge, SectionHead } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { ItemGrid } from "@/components/chrome/ItemGrid";
import Link from "next/link";
const TABS=[{label:"Главная",href:"/app-market"},{label:"Analytics",href:"/app-market/analytics",count:"5"},{label:"Operations",href:"/app-market/operations",count:"6"},{label:"Finance",href:"/app-market/finance",count:"3"},{label:"Установленные",href:"/app-market/installed",count:"2"}];
const CATS:AccCat[]=[
  {label:"Analytics",count:"5",sub:[{label:"COG · себестоимость",count:"2"},{label:"Цены · мониторинг",count:"2"},{label:"BI · отчёты",count:"1"}]},
  {label:"Operations",count:"6",sub:[{label:"Кухня",count:"2"},{label:"Документы",count:"2"},{label:"Резервации",count:"2"}]},
  {label:"Finance",count:"3"},{label:"Customers",count:"2"},
];
const FILTERS:AccFilter[]=[{heading:"Цена",options:["Бесплатные","до €30/мес","€30–50/мес","€50+/мес"]},{heading:"Статус",options:["Установленные","Featured","Beta"]}];
type A={l:string;n:string;c:string;d:string;p:string;f?:boolean};
const APPS:A[]=[
  {l:"R",n:"RestoAudit.ai",c:"Analytics · COG",d:"AI-контроль себестоимости по накладным. 99% точность.",p:"от € 49/мес",f:true},
  {l:"C",n:"CalcBuilder",c:"Operations",d:"Калькуляции и тех-карты, маржа блюд.",p:"от € 29/мес"},
  {l:"P",n:"PriceWatcher",c:"Analytics",d:"Мониторинг цен поставщиков, алерты.",p:"от € 19/мес"},
  {l:"RR",n:"RestoReserve",c:"Customers",d:"Резервации столов, CRM-воронка гостей.",p:"от € 39/мес"},
  {l:"KV",n:"Kitchen Voice",c:"Operations",d:"Голосовой ассистент кухни.",p:"beta"},
  {l:"ML",n:"Mail Agent",c:"Operations",d:"AI-разбор входящих накладных из почты.",p:"от € 25/мес"},
];
function card(a:A){return(<Link href="/app-market/restoaudit" className={`grid grid-cols-[48px_1fr] gap-3.5 border bg-ai-soft p-4 hover:border-ink ${a.f?"border-ai":"border-line"}`}><span className="flex h-12 w-12 items-center justify-center bg-ai text-[18px] font-semibold text-paper">{a.l}</span><div><div className="flex items-center gap-2"><span className="text-[14px] font-semibold">{a.n}</span>{a.f?<Badge tone="ai">featured</Badge>:null}</div><div className="mono my-1.5 text-[9px] uppercase tracking-[0.05em] text-ai">{a.c}</div><div className="mb-2 text-[11.5px] leading-tight text-ink-3">{a.d}</div><div className="mono text-[11px] text-ink-4">{a.p}</div></div></Link>);}
function row(a:A){return(<Link href="/app-market/restoaudit" className="flex items-center gap-4 border-b border-line px-4 py-3 last:border-b-0 hover:bg-paper-2"><span className="flex h-10 w-10 items-center justify-center bg-ai text-[14px] font-semibold text-paper">{a.l}</span><div className="flex-1"><div className="flex items-center gap-2"><span className="text-[13px] font-semibold">{a.n}</span>{a.f?<Badge tone="ai">featured</Badge>:null}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ai">{a.c}</div></div><span className="mono w-28 text-right text-[12px] text-ink-3">{a.p}</span></Link>);}
export default function Page(){return(<>
  <HintBar ctx="App Market · AM1" url="nexx.business/app-market" right="16 приложений"/>
  <SectionHeader crumb="App Market" base="/app-market" tabs={TABS} searchPlaceholder="Поиск по приложениям…"/>
  <div className="mx-auto flex max-w-shell"><AccordionSidebar allLabel="Все приложения" allCount="16" cats={CATS} filters={FILTERS}/><div className="min-w-0 flex-1 px-6 py-6">
    <SectionHead eyebrow="приложения · все домены" title="Каталог приложений · 16"/>
    <ItemGrid items={APPS} total="16" cols={2} pages={3} renderCard={(a,i)=><div key={i}>{card(a)}</div>} renderRow={(a,i)=><div key={i}>{row(a)}</div>}/>
  </div></div></>);}
