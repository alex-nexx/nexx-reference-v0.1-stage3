import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { StatusTag, SectionHead } from "@/components/ui";
import { ConnectButton } from "@/components/chrome/ConnectButton";
import Link from "next/link";
const TABS=[{label:"Главная",href:"/services"},{label:"Рекомендуемые",href:"/services/featured"},{label:"Запросы и тендеры",href:"/services/tenders",count:"6",dot:"svc" as const},{label:"Новые провайдеры услуг",href:"/services/new",count:"8"},{label:"Избранное",href:"/services/favorites",count:"18"}];
const CATS:AccCat[]=[{label:"Бухгалтерия и налоги",count:"320"},{label:"Юр. услуги",count:"180"},{label:"IT и POS",count:"240"},{label:"Маркетинг и SMM",count:"160"},{label:"Клининг",count:"90"},{label:"Логистика",count:"110"},{label:"Ремонт",count:"140"},{label:"Обучение и HR",count:"70"},{label:"Дизайн",count:"95"}];
const FILTERS:AccFilter[]=[{heading:"Тип оплаты",options:["Почасово","Абонемент"]}];
const SRV:[string,string][]=[["Ведение учёта · мес","€ 280"],["Зарплатный проект","€ 8 / сотрудник"],["VID декларации","€ 60 / шт"],["Годовой отчёт","€ 450"]];
export default function Page(){return(<>
  <HintBar ctx="Карточка провайдера услуг" url="nexx.business/services/baltic-account"/>
  <SectionHeader crumb="Каталог услуг" base="/services" tabs={TABS} searchPlaceholder="Поиск по услугам…"/>
  <div className="mx-auto flex max-w-shell"><AccordionSidebar allLabel="Все категории" allCount="340+" cats={CATS} filters={FILTERS}/><div className="min-w-0 flex-1 px-6 py-6">
    <Link href="/services/filters" className="mono mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-ink-4 hover:text-ink">← вернуться к списку</Link>
    <div className="flex items-start gap-5 border border-line bg-paper p-6">
      <span className="flex h-16 w-16 items-center justify-center bg-svc text-[20px] font-semibold text-paper">BA</span>
      <div className="flex-1"><div className="mb-1 flex items-center gap-3"><h1 className="text-[24px] font-medium tracking-[-0.02em]">SIA BalticAccount</h1><StatusTag tone="svc">★ 4.8</StatusTag></div><div className="mono text-[11px] uppercase tracking-[0.05em] text-ink-4">бухгалтерия · учёт и отчётность · зарплата · VID</div></div>
      <ConnectButton label="Запросить предложение" accent="svc" title="SIA BalticAccount" subtitle="провайдер услуг · бухгалтерия"
        fields={[
          { type: "select", label: "Ваш ресторан / точка", options: ["Gobi Restaurant · Brīvības 152", "Все точки"] },
          { type: "multi", label: "Нужные услуги", options: ["Ведение учёта", "Зарплата", "VID декларации", "Годовой отчёт", "Аудит"] },
          { type: "select", label: "Формат сотрудничества", options: ["Абонемент / мес", "Разовый проект", "Почасово"] },
          { type: "text", label: "Бриф / задача", placeholder: "опишите задачу" },
        ]} />
    </div>
    <div className="mt-5 grid grid-cols-[1fr_300px] gap-5">
      <div className="border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">услуги и цены</div>{SRV.map(([n,p],i)=>(<div key={i} className="flex items-center justify-between border-b border-line px-4 py-3 text-[13px] last:border-b-0"><span className="font-medium">{n}</span><span className="mono font-semibold text-svc">{p}</span></div>))}</div>
      <div className="h-fit border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">о провайдере услуг</div>{[["Регион","Латвия · Рига"],["Опыт","12 лет"],["Клиентов","140+"],["Формат","Удалённо · на месте"]].map(([k,v])=>(<div key={k} className="flex justify-between border-b border-line px-4 py-2.5 text-[12.5px] last:border-b-0"><span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span><span className="font-medium">{v}</span></div>))}</div>
    </div>
  </div></div></>);}
