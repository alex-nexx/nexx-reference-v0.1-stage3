"use client";
import { useState } from "react";
import { Badge, SectionHead } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { ItemGrid } from "@/components/chrome/ItemGrid";
import Link from "next/link";
const TABS=[{label:"Главная",href:"/companies"},{label:"Поставщики",href:"/companies/suppliers",count:"1,840"},{label:"Провайдеры услуг",href:"/companies/contractors",count:"620"},{label:"Партнёры",href:"/companies/partners",count:"24"},{label:"Подключённые",href:"/companies/connected",count:"38"},{label:"Рейтинги",href:"/companies/ratings"}];
const CATS:AccCat[]=[{label:"Инфраструктура",count:"6"},{label:"Платежи · POS",count:"8"},{label:"EDI · e-invoice",count:"6"},{label:"Сервисы",count:"4"}];
const FILTERS:AccFilter[]=[{heading:"Регион",options:["Латвия","Литва","Эстония"]},{heading:"Статус",options:["Подключённые","Verified","Новые"]}];
type C={l:string;n:string;c:string;tone:"pos"|"edge"|"ink"|"partner";tag:string};
const COMP:C[]=[{l:"H",n:"Hetzner Cloud",c:"инфраструктура",tone:"partner",tag:"−20%"},{l:"PT",n:"Paynt",c:"эквайринг · POS",tone:"partner",tag:"3 мес free"},{l:"ST",n:"Stripe",c:"платежи",tone:"partner",tag:"купон €100"},{l:"SY",n:"Syrve",c:"POS",tone:"partner",tag:"−15%"},{l:"TL",n:"Telema",c:"EDI",tone:"partner",tag:"trial"},{l:"ED",n:"Edisoft",c:"EDI",tone:"partner",tag:"−10%"}];
function card(c:C){return(<Link href="/companies/profile" className="flex items-center gap-3 border border-line bg-paper p-4 hover:border-ink"><span className="flex h-9 w-9 items-center justify-center border border-line bg-paper-2 text-[13px] font-semibold">{c.l}</span><div className="min-w-0 flex-1"><div className="truncate text-[13px] font-semibold">{c.n}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{c.c}</div></div><Badge tone={c.tone}>{c.tag}</Badge></Link>);}
function row(c:C){return(<Link href="/companies/profile" className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 hover:bg-paper-2"><span className="flex h-8 w-8 items-center justify-center border border-line bg-paper-2 text-[12px] font-semibold">{c.l}</span><div className="flex-1"><div className="text-[13px] font-semibold">{c.n}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{c.c}</div></div><Badge tone={c.tone}>{c.tag}</Badge></Link>);}
export default function Page(){
  const [q,setQ]=useState("");
  const ql=q.trim().toLowerCase();
  const items=COMP.filter((c)=>!ql||c.n.toLowerCase().includes(ql)||c.c.toLowerCase().includes(ql));
  return(<>
  <HintBar ctx="База компаний · Партнёры" url="nexx.business/companies/partners" right="24 партнёра"/>
  <SectionHeader crumb="База компаний" base="/companies" tabs={TABS} searchPlaceholder="Поиск по компаниям…" query={q} onQuery={setQ}/>
  <div className="mx-auto flex max-w-shell"><AccordionSidebar allLabel="Партнёры" allCount="24" cats={CATS} filters={FILTERS}/><div className="min-w-0 flex-1 px-6 py-6">
    <SectionHead eyebrow="каталог компаний · маркетинговые партнёрства" title={ql?`Партнёры · ${items.length}`:"Партнёры · 24"}/>
    {items.length>0?<ItemGrid items={items} total="24" cols={2} pages={3} renderCard={(c,i)=><div key={i}>{card(c)}</div>} renderRow={(c,i)=><div key={i}>{row(c)}</div>}/>:<div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">ничего не найдено по запросу «{q}»</div>}
  </div></div></>);}
