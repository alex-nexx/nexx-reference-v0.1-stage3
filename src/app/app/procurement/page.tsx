import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
const M=[["Оборот / 30д","€24,580","↑ +12.4%"],["Открытых заказов","12","ожидают"],["Поставщиков","8","активны"],["Экономия AI","€1,840","7.5%"]];
const ATT:[string,string,"warn"|"neg"][]=[["3 заказа ожидают подтверждения","2 дня","warn"],["Накладная ORD-0040 — расхождение","требует сверки","neg"],["Прайс SIA RODANS вырос на 33%","куриное филе","warn"]];
export default function Page(){return(<><HintBar ctx="Procurement · Overview" url="app.nexx.business/procurement" right="miniapp · buyer"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Procurement · Overview</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">закупки · приёмка · поставщики · 30 дней</div>
    <div className="mb-6 grid grid-cols-4 gap-3">{M.map(([l,v,d],i)=>(<div key={i} className="border border-line bg-paper p-4"><div className="mono mb-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{l}</div><div className="mono text-[20px] font-semibold">{v}</div><div className="mono mt-1 text-[10px] text-ink-4">{d}</div></div>))}</div>
    <div className="border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">требует внимания</div>{ATT.map(([t,s,tone],i)=>(<div key={i} className="flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0"><div className="flex items-center gap-2"><span className={`h-2 w-2 ${tone==="neg"?"bg-neg":"bg-warn"}`}/><span className="text-[13px] font-medium">{t}</span></div><StatusTag tone={tone}>{s}</StatusTag></div>))}</div>
  </div></>);}
