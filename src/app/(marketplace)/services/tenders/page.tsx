import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { Badge, SectionHead } from "@/components/ui";
const TABS=[{label:"Главная",href:"/services"},{label:"Рекомендуемые",href:"/services/featured"},{label:"Запросы и тендеры",href:"/services/tenders",count:"6",dot:"svc" as const},{label:"Новые провайдеры услуг",href:"/services/new",count:"8"},{label:"Избранное",href:"/services/favorites",count:"18"}];
const CATS:AccCat[]=[{label:"Бухгалтерия и налоги",count:"320"},{label:"Юр. услуги",count:"180"},{label:"IT и POS",count:"240"},{label:"Маркетинг и SMM",count:"160"},{label:"Клининг",count:"90"},{label:"Логистика",count:"110"}];
const FILTERS:AccFilter[]=[{heading:"Бюджет",options:["до €1,000","€1,000–5,000","€5,000+"]},{heading:"Срок",options:["до 7 дней","до месяца","3+ мес"]}];
const T:[string,string,string,string][]=[["SIA Gobi Restaurant","IT-аудит инфраструктуры ресторана","Budget €3,500 · deadline 14d","new · 2h"],["SIA Mirastyle","Cloud migration POS-системы","Budget €12,000 · 6 weeks","new · 6h"],["SIA Catch","SMM-сопровождение на 3 мес","Budget €1,800 · deadline 7d","new · 1d"],["SIA Vegstop","Редизайн меню и брендинг","Budget €2,400 · deadline 10d","new · 2d"],["SIA El Picante","Настройка Syrve + обучение","Budget €1,200 · deadline 5d","new · 3d"],["AM GROUP","Юридический аудит договоров","Budget €900 · deadline 7d","new · 4d"]];
export default function Page(){return(<>
  <HintBar ctx="Каталог услуг · Запросы и тендеры" url="nexx.business/services/tenders" right="6 открытых"/>
  <SectionHeader crumb="Каталог услуг" base="/services" tabs={TABS} searchPlaceholder="Поиск по запросам…"/>
  <div className="mx-auto flex max-w-shell"><AccordionSidebar allLabel="Все категории" allCount="340+" cats={CATS} filters={FILTERS}/><div className="min-w-0 flex-1 px-6 py-6">
    <SectionHead eyebrow="rfq · открытые запросы" title="Запросы и тендеры · 6" link="Разместить запрос →"/>
    <div className="grid grid-cols-2 gap-3">{T.map(([co,t,m,tag],i)=>(<div key={i} className="border border-line bg-paper p-4"><div className="mb-2 flex items-center justify-between"><span className="text-[12.5px] font-semibold">{co}</span><Badge tone="svc">{tag}</Badge></div><div className="mb-2.5 text-[13.5px] font-medium leading-tight">{t}</div><div className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">{m}</div></div>))}</div>
  </div></div></>);}
