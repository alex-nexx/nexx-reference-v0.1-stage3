"use client";
import { useState } from "react";
import { CatalogSidebar } from "@/components/chrome/CatalogSidebar";
import { Badge, Button, StatusTag } from "@/components/ui";
import { ConnectModal, type ConnectConfig } from "@/components/chrome/ConnectButton";
import { SupplierHover } from "@/components/chrome/SupplierHover";
import { HintBar } from "@/components/chrome/ScreenNav";
import Link from "next/link";

// ea = активная связь (relationship) с поставщиком — это R1-гейт на заказ.
// Цифровая подпись e-agreement (Smart-ID / e-paraksts) — Phase 2, не гейтит заказ в R1.
type Sup={name:string;net:string;gross:string;vat:string;note:string;ea:boolean};
const SUPPLIERS:Sup[]=[
  {name:"SIA RODANS",net:"€ 14.00",gross:"€ 16.94",vat:"21%",note:"−€4.40 дешевле",ea:true},
  {name:"SIA Vitulus",net:"€ 16.80",gross:"€ 20.33",vat:"21%",note:"−€1.60 дешевле",ea:false},
  {name:"SIA REATON FOOD",net:"€ 18.40",gross:"€ 22.26",vat:"21%",note:"текущий выбор",ea:true},
  {name:"SIA SANITEX",net:"€ 19.20",gross:"€ 23.23",vat:"21%",note:"+€0.80 дороже",ea:true},
];
const SPEC=[["Тип","филе охлаждённое"],["Категория","премиум"],["Происхождение","Латвия · Кулдига"],["Срок годности","14 дней при +2°C"],["Сертификаты","EU Quality"],["Заморозка","нет · chilled"]];
const PACKS=["вакуум 1–2 кг","вакуум 5 кг","ящик 10 кг","под заказ"];
const REC:[string,string,string][]=[["Говядина рибай dry-aged","SIA RODANS","€ 26.86"],["Говядина вырезка","SIA Vitulus","€ 23.88"],["Говядина лопатка","SIA REATON","€ 10.25"]];
function connCfg(name:string):ConnectConfig{return{title:name,subtitle:"поставщик · мясо, рыба",fields:[
  {type:"select",label:"Ваш ресторан / точка",options:["Gobi Restaurant · Brīvības 152","Все точки"]},
  {type:"multi",label:"Группы товаров",options:["Говядина","Свинина","Птица","Рыба","Морепродукты"]},
  {type:"select",label:"Планируемый оборот / мес",options:["до €1,000","€1,000–5,000","€5,000+"]},
  {type:"text",label:"Комментарий",placeholder:"необязательно"},
]};}

export default function Page(){
  const [supIdx,setSupIdx]=useState(2);
  const [pack,setPack]=useState(0);
  const [packOpen,setPackOpen]=useState(false);
  const [connFor,setConnFor]=useState<string|null>(null);
  const cur=SUPPLIERS[supIdx];
  return(<>
  <HintBar ctx="Карточка товара · C2" url="nexx.business/catalog/p/beef-fillet"/>
  {/* breadcrumb (вместо легаси CatalogTabbar) — единый стандарт публичных разделов */}
  <div className="border-b border-line bg-paper"><div className="mx-auto max-w-shell px-6"><div className="mono flex items-center gap-2 py-2 text-[10px] uppercase tracking-[0.05em] text-ink-4">
    <Link href="/" className="hover:text-ink">Главная</Link><span className="text-line-3">/</span>
    <Link href="/catalog" className="hover:text-ink">Каталог товаров</Link><span className="text-line-3">/</span>
    <Link href="/catalog/category" className="hover:text-ink">Мясо</Link><span className="text-line-3">/</span>
    <span className="text-ink">Говядина филе</span>
  </div></div></div>
  <ConnectModal open={!!connFor} onClose={()=>setConnFor(null)} config={connCfg(connFor??"")}/>
  <div className="mx-auto flex max-w-shell"><CatalogSidebar activeSub="Говядина"/><div className="min-w-0 flex-1 px-6 py-6">
    <Link href="/catalog/category" className="mono mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-ink-4 hover:text-ink">← вернуться к списку</Link>
    <div className="grid grid-cols-2 gap-10">
      <div>
        <div className="flex h-[360px] items-center justify-center border border-line bg-paper-2"><span className="mono text-[10px] tracking-[0.1em] text-ink-5">PRODUCT IMAGE</span></div>
        <div className="mt-5 border border-line">
          <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">характеристики</div>
          <div className="grid grid-cols-2">{SPEC.map(([k,v],i)=>(<div key={k} className={`border-b border-line px-4 py-2.5 ${i%2===0?"border-r":""}`}><div className="mono text-[9px] uppercase tracking-[0.05em] text-ink-4">{k}</div><div className="text-[12.5px] font-medium">{v}</div></div>))}</div>
          <div className="px-4 py-3"><div className="mono mb-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">описание</div><p className="text-[12.5px] leading-relaxed text-ink-3">Охлаждённое говяжье филе премиум-категории, локальное производство (Латвия, Кулдига). Подходит для стейков, тартара, медальонов. Поставка в вакуумной упаковке, срок годности 14 дней при +2°C.</p></div>
        </div>
      </div>

      <div>
        <SupplierHover name={cur.name}/>
        <h1 className="mb-3 text-[26px] font-medium leading-tight tracking-[-0.02em]">Говядина филе охлаждённое, премиум</h1>
        <div className="mono mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.05em] text-ink-4">SKU · BF-F-PR-001 <StatusTag tone="pos">в наличии · 12 кг</StatusTag></div>

        <div className="border border-line p-5">
          <div className="mono text-[28px] font-semibold">{cur.net} <span className="text-[14px] font-normal text-ink-4">/ кг · без НДС</span></div>
          <div className="mono mt-1 text-[11px] text-ink-4">НДС {cur.vat} · с НДС {cur.gross}/кг</div>
          <div className="relative mt-4">
            <div className="mono mb-1 text-[9px] uppercase tracking-[0.06em] text-ink-4">упаковка</div>
            <button onClick={()=>setPackOpen(!packOpen)} className="flex w-full items-center justify-between border border-line bg-paper px-3 py-2 text-[12.5px]"><span>{PACKS[pack]}</span><span className="mono text-ink-4">⌄</span></button>
            {packOpen && <div className="absolute z-10 w-full border border-line bg-paper">{PACKS.map((p,i)=>(<button key={p} onClick={()=>{setPack(i);setPackOpen(false);}} className={`block w-full px-3 py-2 text-left text-[12.5px] hover:bg-paper-2 ${i===pack?"font-semibold bg-paper-2":""}`}>{p}</button>))}</div>}
          </div>
          {cur.ea ? (
            <div className="mt-4 flex flex-wrap items-center gap-1.5"><Badge tone="pos">подключён</Badge><span className="mono border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-ink-4">мин. заказ €50</span><span className="mono border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-ink-4">доставка завтра</span><span className="mono border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] text-ink-4">отсрочка 14 дней</span></div>
          ):(
            <div className="mt-4 flex items-center gap-2"><StatusTag tone="warn">не подключён</StatusTag><button onClick={()=>setConnFor(cur.name)} className="mono text-[10px] uppercase tracking-[0.04em] text-edge hover:underline">подключить поставщика →</button></div>
          )}
          <div className="mt-4 flex gap-2"><div className="flex items-center border border-line"><span className="px-3 py-2">−</span><span className="mono px-4">5</span><span className="px-3 py-2">+</span></div><Button className="flex-1">+ В корзину · {cur.net} ×5</Button></div>
        </div>

        <div className="mt-5 border border-line">
          <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">та же позиция у других · 7 · цена /кг без НДС</div>
          {SUPPLIERS.map((s,i)=>{const active=i===supIdx;return(
            <div key={s.name} className={`flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0 ${active?"bg-edge-soft":(!s.ea?"bg-warn-soft":"")}`}>
              <div className="flex items-center gap-2"><span className="text-[12.5px] font-semibold">{s.name}</span>{s.ea?<Badge tone="pos">связь</Badge>:<button onClick={()=>setConnFor(s.name)} className="mono text-[9px] uppercase tracking-[0.04em] text-edge hover:underline">подключить →</button>}</div>
              <div className="flex items-center gap-3">
                <span className={`mono text-[11px] ${s.note.includes('дешевле')?"text-pos":s.note.includes('дороже')?"text-warn":"text-ink-4"}`}>{s.note}</span>
                <span className="mono text-[13px] font-semibold">{s.net}</span>
                {active ? <span className="mono w-[110px] text-right text-[10px] uppercase tracking-[0.04em] text-edge">выбран</span>
                        : <button onClick={()=>setSupIdx(i)} className="mono w-[110px] border border-line px-2 py-1 text-[10px] uppercase tracking-[0.04em] hover:border-ink hover:bg-ink hover:text-paper">заменить →</button>}
              </div>
            </div>);})}
        </div>
      </div>
    </div>

    <div className="mt-8 border-t-2 border-ink pt-5">
      <div className="mono mb-1 text-[10px] uppercase tracking-[0.1em] text-ai">◈ ai рекомендации · похожие по применению</div>
      <div className="mb-4 text-[15px] font-medium">С этим товаром берут · альтернативы говядины</div>
      <div className="grid grid-cols-3 gap-3">{REC.map(([n,sup,p],i)=>(<Link key={i} href="/catalog/product" className="grid grid-cols-[64px_1fr] gap-3 border border-line bg-paper p-3 hover:border-ai"><div className="flex h-16 items-center justify-center bg-paper-2"><span className="mono text-[8px] text-ink-5">IMG</span></div><div><div className="text-[13px] font-semibold leading-tight">{n}</div><div className="mono my-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">{sup}</div><div className="mono text-[13px] font-semibold">{p}<span className="text-[9px] text-ink-4">/кг без НДС</span></div></div></Link>))}</div>
    </div>
  </div></div></>);}
