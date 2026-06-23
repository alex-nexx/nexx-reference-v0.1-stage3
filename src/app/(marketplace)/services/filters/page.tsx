"use client";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { ItemGrid } from "@/components/chrome/ItemGrid";
import { SectionHead } from "@/components/ui";
import Link from "next/link";
const TABS=[{label:"Главная",href:"/services"},{label:"Рекомендуемые",href:"/services/featured"},{label:"Запросы и тендеры",href:"/services/tenders",count:"6",dot:"svc" as const},{label:"Новые провайдеры услуг",href:"/services/new",count:"8"},{label:"Избранное",href:"/services/favorites",count:"18"}];
const CATS:AccCat[]=[{label:"Бухгалтерия и налоги",count:"320"},{label:"Юр. услуги",count:"180"},{label:"IT и POS",count:"240"},{label:"Маркетинг и SMM",count:"160"},{label:"Клининг",count:"90"},{label:"Логистика",count:"110"},{label:"Ремонт",count:"140"},{label:"Обучение и HR",count:"70"},{label:"Дизайн",count:"95"}];
const FILTERS:AccFilter[]=[{heading:"Тип оплаты",options:["Почасово","Проект","Абонемент"]},{heading:"Регион",options:["Латвия","Литва","Эстония"]}];
type S={l:string;n:string;c:string;p:string;r:string};
const SVCS:S[]=[{l:"BA",n:"SIA BalticAccount",c:"Учёт и отчётность",p:"от € 280/мес",r:"4.8"},{l:"IT",n:"ITHS · AI Resto Architect",c:"Учёт · AI",p:"от € 60/час",r:"5.0"},{l:"AC",n:"SIA AccountPro",c:"Учёт и отчётность",p:"от € 240/мес",r:"4.5"},{l:"FN",n:"SIA FinExpert",c:"Учёт · VID",p:"от € 320/мес",r:"4.6"}];
function card(s:S){return(<Link href="/services/contractor" className="block border border-line bg-paper p-4 hover:border-ink"><div className="mb-3.5 flex gap-2.5"><span className="flex h-10 w-10 items-center justify-center border border-line bg-paper-2 text-[13px] font-semibold">{s.l}</span><div><div className="text-[13.5px] font-semibold">{s.n}</div><div className="mono mt-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">{s.c}</div></div></div><div className="flex items-center justify-between border-t border-line pt-3"><span className="mono text-[14px] font-semibold text-svc">{s.p}</span><span className="mono text-[11px] text-ink-3">★ {s.r}</span></div></Link>);}
function row(s:S){return(<Link href="/services/contractor" className="flex items-center gap-4 border-b border-line px-4 py-3 last:border-b-0 hover:bg-paper-2"><span className="flex h-9 w-9 items-center justify-center border border-line bg-paper-2 text-[12px] font-semibold">{s.l}</span><div className="flex-1"><div className="text-[13px] font-semibold">{s.n}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{s.c}</div></div><span className="mono text-[11px] text-ink-3">★ {s.r}</span><span className="mono w-24 text-right text-[13px] font-semibold text-svc">{s.p}</span></Link>);}
export default function Page(){return(<>
  <HintBar ctx="Каталог услуг · Подгруппа · Учёт" url="nexx.business/services?cat=accounting" right="фильтр · учёт"/>
  <SectionHeader crumb="Каталог услуг" base="/services" tabs={TABS} searchPlaceholder="Поиск по услугам…"/>
  <div className="mx-auto flex max-w-shell"><AccordionSidebar allLabel="Все категории" allCount="340+" cats={CATS} filters={FILTERS}/><div className="min-w-0 flex-1 px-6 py-6">
    <div className="mono mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.05em] text-ink-4"><span>Бухгалтерия и налоги</span><span className="text-line-3">/</span><span className="text-ink">Учёт и отчётность</span></div>
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Учёт и отчётность</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">180 услуг · 32 провайдера услуг</div>
    <div className="mb-6 grid grid-cols-2 gap-3">
      <Link href="/services/featured" className="flex items-center justify-between border border-svc bg-svc-soft px-4 py-3"><span className="mono text-[11px] font-semibold uppercase tracking-[0.06em] text-svc">● Рекомендуемые в подгруппе · 4</span><span className="mono text-[11px] text-svc">Все →</span></Link>
      <Link href="/services/tenders" className="flex items-center justify-between border border-edge bg-edge-soft px-4 py-3"><span className="mono text-[11px] font-semibold uppercase tracking-[0.06em] text-edge">● Запросы и тендеры · 2</span><span className="mono text-[11px] text-edge">Все →</span></Link>
    </div>
    <SectionHead eyebrow="провайдеры услуг подгруппы" title="Учёт и отчётность · 180"/>
    <ItemGrid items={SVCS} total="180" cols={3} pages={4} renderCard={(s,i)=><div key={i}>{card(s)}</div>} renderRow={(s,i)=><div key={i}>{row(s)}</div>}/>
  </div></div></>);}
