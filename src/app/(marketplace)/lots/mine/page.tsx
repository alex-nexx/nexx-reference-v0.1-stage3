import { CatalogTabbar } from "@/components/chrome/CatalogTabbar";
import { CatalogSidebar } from "@/components/chrome/CatalogSidebar";
import { SectionHead, StatusTag } from "@/components/ui";
import { ConnectButton } from "@/components/chrome/ConnectButton";
import { HintBar } from "@/components/chrome/ScreenNav";
import Link from "next/link";
const LOTS:[string,string,string,string,number,"warn"|"edge"|"pos"][]=[
  ["Свинина филейная · 1 тонна","UAB Kaunas Mesa","€4.80/кг −22%","680/1000 кг · 18ч",68,"warn"],
  ["Лосось норвежский · 240 кг","SIA Salas Zivis","€21.40/кг −6%","100/240 кг · 2д",42,"edge"],
  ["Креветки тигровые · 500 кг","SIA Helsfud","€23.00/кг −14%","закрыт · оплачен",100,"pos"],
  ["Оливковое масло · 400 л","SIA Amber","€26.00/л −16%","220/400 л · 3д",55,"edge"],
];
export default function Page(){return(<>
  <HintBar ctx="Каталог · Лоты и тендеры" url="nexx.business/catalog/lots" right="4 активных лота"/>
  <CatalogTabbar/>
  <div className="mx-auto flex max-w-shell"><CatalogSidebar/><div className="min-w-0 flex-1 px-6 py-6">
    <div className="mb-5 flex items-center justify-between">
      <div><SectionHead eyebrow="group buy · совместные закупки" title="Лоты и тендеры · 4"/></div>
    </div>
    <div className="mb-3 flex justify-end"><ConnectButton label="+ Создать лот" title="Новый Group Buy лот" subtitle="совместная закупка · вы организатор"
      fields={[
        { type: "text", label: "Товар", placeholder: "напр. Свинина филейная" },
        { type: "select", label: "Поставщик", options: ["UAB Kaunas Mesa", "SIA Reaton Food", "SIA Rodans", "Выбрать…"] },
        { type: "select", label: "Целевой объём", options: ["1 тонна", "500 кг", "250 кг", "Свой объём"] },
        { type: "select", label: "Минимальная партия участника", options: ["20 кг", "50 кг", "100 кг"] },
        { type: "text", label: "Целевая цена / кг", placeholder: "€ 4.80" },
        { type: "select", label: "Срок сбора", options: ["24 часа", "3 дня", "7 дней"] },
        { type: "select", label: "Видимость участников", options: ["Скрыты (по умолчанию)", "Открыты (premium)"] },
      ]} /></div>
    <div className="grid grid-cols-2 gap-3">
      {LOTS.map(([n,sup,price,prog,pct,tone],i)=>(<Link key={i} href="/lots/detail" className="border border-line bg-paper p-4 hover:border-lot">
        <div className="mb-1 flex items-start justify-between"><span className="mono text-[9px] uppercase tracking-[0.06em] text-lot">group buy</span><StatusTag tone={tone}>{tone==="pos"?"закрыт":tone==="warn"?"скоро закр":"активен"}</StatusTag></div>
        <div className="text-[14.5px] font-semibold">{n}</div>
        <div className="mono mb-3 mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">{sup}</div>
        <div className="mono mb-2 text-[16px] font-semibold text-lot">{price}</div>
        <div className="mb-1.5 h-2 bg-paper-3"><div className="h-full bg-lot" style={{width:`${pct}%`}}/></div>
        <div className="mono flex justify-between text-[10px] uppercase tracking-[0.04em] text-ink-4"><span>{prog}</span><span>{pct}%</span></div>
      </Link>))}
    </div>
  </div></div></>);}
