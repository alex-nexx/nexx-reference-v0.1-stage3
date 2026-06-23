import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { Badge, SectionHead } from "@/components/ui";
import Link from "next/link";
const TABS=[{label:"Главная",href:"/services"},{label:"Рекомендуемые",href:"/services/featured"},{label:"Запросы и тендеры",href:"/services/tenders",count:"6",dot:"svc" as const},{label:"Новые провайдеры услуг",href:"/services/new",count:"8"},{label:"Избранное",href:"/services/favorites",count:"18"}];
const CATS:AccCat[]=[{label:"Бухгалтерия и налоги",count:"320"},{label:"Юр. услуги",count:"180"},{label:"IT и POS",count:"240"},{label:"Маркетинг и SMM",count:"160"},{label:"Дизайн",count:"95"},{label:"Логистика",count:"110"}];
const FILTERS:AccFilter[]=[{heading:"Регион",options:["Латвия","Литва","Эстония"]},{heading:"Опыт",options:["1–3 года","3+ лет"]}];
const S:[string,string,string][]=[["DZ","SIA DesignZavod","дизайн · брендинг"],["FC","SIA FoodConsult","технолог · меню"],["HR","SIA HR Baltic","найм · обучение"],["LG","SIA LogiFast","логистика"],["RM","SIA RepairMaster","ремонт · сервис"],["AD","SIA AdPromo","реклама · SMM"]];
export default function Page(){return(<>
  <HintBar ctx="Каталог услуг · Новые провайдеры услуг" url="nexx.business/services/new" right="8 за 30 дней"/>
  <SectionHeader crumb="Каталог услуг" base="/services" tabs={TABS} searchPlaceholder="Поиск по провайдерам услуг…"/>
  <div className="mx-auto flex max-w-shell"><AccordionSidebar allLabel="Все категории" allCount="340+" cats={CATS} filters={FILTERS}/><div className="min-w-0 flex-1 px-6 py-6">
    <SectionHead eyebrow="новые на платформе · 30 дней" title="Новые провайдеры услуг · 8"/>
    <div className="grid grid-cols-3 gap-3">{S.map(([l,n,c],i)=>(<Link key={i} href="/services/contractor" className="flex items-center gap-3 border border-line bg-paper p-4 hover:border-ink"><span className="flex h-10 w-10 items-center justify-center border border-line bg-paper-2 text-[13px] font-semibold">{l}</span><div className="min-w-0 flex-1"><div className="truncate text-[13px] font-semibold">{n}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{c}</div></div><Badge tone="edge">new</Badge></Link>))}</div>
  </div></div></>);}
