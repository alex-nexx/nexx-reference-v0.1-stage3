"use client";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { ItemGrid } from "@/components/chrome/ItemGrid";
import { Badge, SectionHead } from "@/components/ui";
import Link from "next/link";
const TABS=[{label:"Главная",href:"/services"},{label:"Рекомендуемые",href:"/services/featured"},{label:"Запросы и тендеры",href:"/services/tenders",count:"6",dot:"svc" as const},{label:"Новые провайдеры услуг",href:"/services/new",count:"8"},{label:"Избранное",href:"/services/favorites",count:"18"}];
const CATS:AccCat[]=[{label:"Бухгалтерия и налоги",count:"320"},{label:"Юр. услуги",count:"180"},{label:"IT и POS",count:"240"},{label:"Маркетинг и SMM",count:"160"},{label:"Клининг",count:"90"},{label:"Логистика",count:"110"},{label:"Ремонт",count:"140"},{label:"Обучение и HR",count:"70"},{label:"Дизайн",count:"95"}];
const FILTERS:AccFilter[]=[{heading:"Тип оплаты",options:["Почасово","Проект","Абонемент","Разово"]},{heading:"Формат работы",options:["На месте","Удалённо","Гибрид"]},{heading:"Регион",options:["Латвия","Литва","Эстония"]},{heading:"Опыт",options:["1–3 года","3–5 лет","5+ лет"]}];
type S={l:string;n:string;c:string;p:string;f?:boolean;r:string};
const SVCS:S[]=[
  {l:"IT",n:"ITHS · AI Resto Architect",c:"IT · AI · POS",p:"от € 60/час",f:true,r:"5.0"},
  {l:"BA",n:"SIA BalticAccount",c:"Бухгалтерия",p:"от € 280/мес",r:"4.8"},
  {l:"IB",n:"SIA IT Baltic Hub",c:"IT и POS",p:"от € 60/час",r:"4.7"},
  {l:"LC",n:"SIA LegalCo Baltic",c:"Юр. услуги",p:"от € 120/час",r:"4.6"},
  {l:"MK",n:"SIA MakeMedia",c:"Маркетинг и SMM",p:"от € 450/мес",r:"4.5"},
  {l:"CL",n:"SIA CleanPro",c:"Клининг",p:"от € 90/визит",r:"4.4"},
];
function card(s:S){return(<Link href="/services/filters" className={`relative block border bg-paper p-4 hover:border-ink ${s.f?"border-svc":"border-line"}`}>{s.f?<Badge tone="svc">featured</Badge>:null}<div className="mb-3.5 mt-2 flex gap-2.5"><span className={`flex h-10 w-10 items-center justify-center text-[13px] font-semibold ${s.f?"bg-svc text-paper":"border border-line bg-paper-2"}`}>{s.l}</span><div><div className="text-[13.5px] font-semibold">{s.n}</div><div className="mono mt-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">{s.c}</div></div></div><div className="flex items-center justify-between border-t border-line pt-3"><span className="mono text-[14px] font-semibold text-svc">{s.p}</span><span className="mono text-[11px] text-ink-3">★ {s.r}</span></div></Link>);}
function row(s:S){return(<Link href="/services/filters" className="flex items-center gap-4 border-b border-line px-4 py-3 last:border-b-0 hover:bg-paper-2"><span className="flex h-9 w-9 items-center justify-center border border-line bg-paper-2 text-[12px] font-semibold">{s.l}</span><div className="flex-1"><div className="text-[13px] font-semibold">{s.n}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{s.c}</div></div>{s.f?<Badge tone="svc">featured</Badge>:null}<span className="mono text-[11px] text-ink-3">★ {s.r}</span><span className="mono w-24 text-right text-[13px] font-semibold text-svc">{s.p}</span></Link>);}
export default function Page(){return(<>
  <HintBar ctx="Каталог услуг · PS1" url="nexx.business/services" right="340+ услуг · 180 провайдеров услуг"/>
  <SectionHeader crumb="Каталог услуг" base="/services" tabs={TABS} searchPlaceholder="Поиск по услугам и провайдерам услуг…"/>
  <div className="mx-auto flex max-w-shell"><AccordionSidebar allLabel="Все категории" allCount="340+" cats={CATS} filters={FILTERS}/><div className="min-w-0 flex-1 px-6 py-6">
    <SectionHead eyebrow="провайдеры услуг · все категории" title="Услуги · 340"/>
    <ItemGrid items={SVCS} total="340" cols={3} pages={6} renderCard={(s,i)=><div key={i}>{card(s)}</div>} renderRow={(s,i)=><div key={i}>{row(s)}</div>}/>
  </div></div></>);}
