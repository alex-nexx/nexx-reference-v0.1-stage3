"use client";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { ConnectButton } from "@/components/chrome/ConnectButton";
import { StatusTag, SectionHead } from "@/components/ui";
import Link from "next/link";
const TABS=[{label:"Главная",href:"/companies"},{label:"Поставщики",href:"/companies/suppliers",count:"1,840"},{label:"Провайдеры услуг",href:"/companies/contractors",count:"620"},{label:"Партнёры",href:"/companies/partners",count:"24"},{label:"Подключённые",href:"/companies/connected",count:"38"},{label:"Рейтинги",href:"/companies/ratings"}];
const CATS:AccCat[]=[{label:"Поставщики",count:"1,840"},{label:"Провайдеры услуг",count:"620"},{label:"Партнёры",count:"24"}];
const FILTERS:AccFilter[]=[{heading:"Регион",options:["Латвия","Литва","Эстония"]},{heading:"Статус",options:["Подключённые","Verified"]}];
const META=[["Рег. номер","LV 40103xxxxx"],["НДС","LV40103xxxxx"],["NACE","46.32 · опт"],["Регион","Латвия · Рига"],["На платформе","с 2024"],["Рейтинг","4.9 / 5"]];
const PROD:[string,string][]=[["Говядина филе охлаждённое","€ 18.40"],["Говядина рибай dry-aged","€ 32.50"],["Лосось норвежский","€ 22.80"],["Свинина карбонад","€ 9.20"],["Куриное филе","€ 8.70"],["Креветки тигровые","€ 24.50"]];
export default function Page(){return(<>
  <HintBar ctx="База компаний · Профиль" url="nexx.business/companies/reaton-food"/>
  <SectionHeader crumb="База компаний" base="/companies" tabs={TABS} searchPlaceholder="Поиск по компаниям…"/>
  <div className="mx-auto flex max-w-shell"><AccordionSidebar allLabel="Все компании" allCount="2,740" cats={CATS} filters={FILTERS}/><div className="min-w-0 flex-1 px-6 py-6">
    <Link href="/companies" className="mono mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-ink-4 hover:text-ink">← вернуться к списку</Link>
    <div className="flex items-start gap-5 border border-line bg-paper p-6">
      <span className="flex h-16 w-16 items-center justify-center bg-ink text-[20px] font-semibold text-paper">R</span>
      <div className="flex-1"><div className="mb-1 flex items-center gap-3"><h1 className="text-[24px] font-medium tracking-[-0.02em]">SIA REATON FOOD</h1><StatusTag tone="pos">connected</StatusTag></div><div className="mono text-[11px] uppercase tracking-[0.05em] text-ink-4">поставщик · мясо, рыба, морепродукты · 420 SKU · ★ 4.9</div></div>
      <ConnectButton label="Подключить поставщика" title="SIA REATON FOOD" subtitle="поставщик · мясо, рыба"
        fields={[
          { type: "select", label: "Ваш ресторан / точка", options: ["Gobi Restaurant · Brīvības 152","Все точки"] },
          { type: "multi", label: "Группы товаров", options: ["Говядина","Свинина","Птица","Рыба","Морепродукты"] },
          { type: "select", label: "Планируемый оборот / мес", options: ["до €1,000","€1,000–5,000","€5,000+"] },
          { type: "text", label: "Комментарий", placeholder: "необязательно" },
        ]} />
    </div>
    <div className="mt-5 grid grid-cols-[1fr_300px] gap-5">
      <div><SectionHead eyebrow="каталог компании" title="Товары · 420" link="Все →"/>
        <div className="grid grid-cols-3 gap-3">{PROD.map(([n,p],i)=>(<Link key={i} href="/catalog/product" className="border border-line bg-paper pb-3 hover:border-ink"><div className="flex h-[100px] items-center justify-center bg-paper-2"><span className="mono text-[9px] tracking-[0.1em] text-ink-5">PRODUCT</span></div><div className="mx-3 mb-2 mt-2.5 min-h-[32px] text-[12.5px] font-semibold leading-tight">{n}</div><div className="mx-3 mono text-[14px] font-semibold">{p}</div></Link>))}</div>
      </div>
      <div className="h-fit border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">о компании</div>{META.map(([k,v])=>(<div key={k} className="flex justify-between border-b border-line px-4 py-2.5 text-[12.5px] last:border-b-0"><span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span><span className="font-medium">{v}</span></div>))}</div>
    </div>
  </div></div></>);}
