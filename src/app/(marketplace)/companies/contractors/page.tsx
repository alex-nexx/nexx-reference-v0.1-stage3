"use client";
import { useState } from "react";
import { Badge, SectionHead } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { AccordionSidebar, type AccCat, type AccFilter } from "@/components/chrome/AccordionSidebar";
import { ItemGrid } from "@/components/chrome/ItemGrid";
import Link from "next/link";
const TABS=[{label:"Главная",href:"/companies"},{label:"Поставщики",href:"/companies/suppliers",count:"1,840"},{label:"Провайдеры услуг",href:"/companies/contractors",count:"620"},{label:"Партнёры",href:"/companies/partners",count:"24"},{label:"Подключённые",href:"/companies/connected",count:"38"},{label:"Рейтинги",href:"/companies/ratings"}];
const CATS:AccCat[]=[{label:"Бухгалтерия",count:"180"},{label:"IT · POS",count:"160"},{label:"Маркетинг",count:"120"},{label:"Юр. услуги",count:"80"},{label:"Прочее",count:"80"}];
const FILTERS:AccFilter[]=[{heading:"Регион",options:["Латвия","Литва","Эстония"]},{heading:"Статус",options:["Подключённые","Verified","Новые"]}];
type C={l:string;n:string;c:string;tone:"pos"|"edge"|"ink"|"partner";tag:string};
const COMP:C[]=[{l:"BA",n:"SIA BalticAccount",c:"бухгалтерия",tone:"pos",tag:"подключён"},{l:"IT",n:"ITHS",c:"IT · AI · POS",tone:"pos",tag:"подключён"},{l:"IB",n:"SIA IT Baltic Hub",c:"IT · POS",tone:"ink",tag:"verified"},{l:"LC",n:"SIA LegalCo Baltic",c:"юр. услуги",tone:"ink",tag:"verified"},{l:"MK",n:"SIA MakeMedia",c:"маркетинг",tone:"ink",tag:"verified"},{l:"CL",n:"SIA CleanPro",c:"клининг",tone:"edge",tag:"new"}];
function card(c:C){return(<Link href="/companies/profile" className="flex items-center gap-3 border border-line bg-paper p-4 hover:border-ink"><span className="flex h-9 w-9 items-center justify-center border border-line bg-paper-2 text-[13px] font-semibold">{c.l}</span><div className="min-w-0 flex-1"><div className="truncate text-[13px] font-semibold">{c.n}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{c.c}</div></div><Badge tone={c.tone}>{c.tag}</Badge></Link>);}
function row(c:C){return(<Link href="/companies/profile" className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 hover:bg-paper-2"><span className="flex h-8 w-8 items-center justify-center border border-line bg-paper-2 text-[12px] font-semibold">{c.l}</span><div className="flex-1"><div className="text-[13px] font-semibold">{c.n}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{c.c}</div></div><Badge tone={c.tone}>{c.tag}</Badge></Link>);}
export default function Page(){
  const [q,setQ]=useState("");
  const ql=q.trim().toLowerCase();
  const items=COMP.filter((c)=>!ql||c.n.toLowerCase().includes(ql)||c.c.toLowerCase().includes(ql));
  return(<>
  <HintBar ctx="База компаний · Провайдеры услуг" url="nexx.business/companies/contractors" right="620 провайдеров услуг"/>
  <SectionHeader crumb="База компаний" base="/companies" tabs={TABS} searchPlaceholder="Поиск по компаниям…" query={q} onQuery={setQ}/>
  <div className="mx-auto flex max-w-shell"><AccordionSidebar allLabel="Провайдеры услуг" allCount="620" cats={CATS} filters={FILTERS}/><div className="min-w-0 flex-1 px-6 py-6">
    <SectionHead eyebrow="каталог компаний" title={ql?`Провайдеры услуг · ${items.length}`:"Провайдеры услуг · 620"}/>
    {items.length>0?<ItemGrid items={items} total="620" cols={2} pages={8} renderCard={(c,i)=><div key={i}>{card(c)}</div>} renderRow={(c,i)=><div key={i}>{row(c)}</div>}/>:<div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">ничего не найдено по запросу «{q}»</div>}
  </div></div></>);}
