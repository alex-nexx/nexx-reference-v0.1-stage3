import { Badge, SectionHead } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader, FilterColumn } from "@/components/chrome/SectionHeader";
const TABS=[
  {label:"Главная",href:"/partners"},
  {label:"Скидки",href:"/partners/discounts",count:"14",dot:"partner" as const},
  {label:"Купоны",href:"/partners/coupons",count:"6",dot:"partner" as const},
  {label:"Бесплатный период",href:"/partners/trials",count:"4"},
  {label:"Избранное",href:"/partners/favorites"},
];
const FCOL=[
  {heading:"Тип выгоды",options:[{label:"Скидка",count:"14",checkbox:true},{label:"Купон",count:"6",checkbox:true},{label:"Бесплатный период",count:"4",checkbox:true},{label:"Кешбэк · бонус",count:"3",checkbox:true}]},
  {heading:"Категория партнёра",options:[{label:"Инфраструктура"},{label:"Платежи · POS"},{label:"EDI · e-invoice"},{label:"Сервисы"}]},
];
const P:[string,string,string,string][]=[["H","Hetzner Cloud","Инфраструктура","−20% на VPS"],["PT","Paynt","Эквайринг · POS","3 мес бесплатно"],["ST","Stripe","Платежи","купон €100"],["SY","Syrve","POS-система","−15% первый год"],["TL","Telema","EDI","30 дней trial"],["ED","Edisoft","EDI · e-invoice","−10% годовой"]];
export default function Page(){return(<>
  <HintBar ctx="Партнёры · Hub · PH1" url="nexx.business/partners" right="24 партнёра · маркетинговый канал"/>
  <SectionHeader crumb="Партнёры" base="/partners" tabs={TABS} searchPlaceholder="Поиск по партнёрам и предложениям…"/>
  <div className="mx-auto flex max-w-shell">
    <FilterColumn title="Фильтры" allLabel="Все предложения" allCount="24" groups={FCOL}/>
    <div className="min-w-0 flex-1 px-6 py-6">
      <SectionHead eyebrow="партнёрские предложения · выгода для участников" title="Партнёры · 24" link="Категории →"/>
      <div className="grid grid-cols-2 gap-3">{P.map(([l,n,c,offer],i)=>(<div key={i} className="flex items-center gap-3 border border-partner bg-partner-soft p-4"><span className="flex h-11 w-11 items-center justify-center bg-partner text-[14px] font-semibold text-paper">{l}</span><div className="flex-1"><div className="text-[14px] font-semibold">{n}</div><div className="mono mt-0.5 text-[9px] uppercase tracking-[0.05em] text-ink-4">{c}</div></div><Badge tone="partner">{offer}</Badge></div>))}</div>
    </div>
  </div></>);}
