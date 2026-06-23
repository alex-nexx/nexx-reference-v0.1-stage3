import { HintBar } from "@/components/chrome/ScreenNav";
const M=[["Оборот / 30д","€24,580","↑ +12.4%"],["Средний чек","€585","↑ +4%"],["Поставщиков","8","— stable"],["Экономия AI","€1,840","7.5%"]];
const CAT:[string,string,number][]=[["Мясо и рыба","€9,420",62],["Овощи","€4,100",28],["Напитки","€3,800",25],["Бакалея","€2,900",19],["Алкоголь","€2,360",16]];
export default function Page(){return(<><HintBar ctx="Procurement · Аналитика" url="app.nexx.business/procurement/analytics" right="30 дней"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Аналитика закупок</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">30 дней · по категориям и поставщикам</div>
    <div className="mb-6 grid grid-cols-4 gap-3">{M.map(([l,v,d],i)=>(<div key={i} className="border border-line bg-paper p-4"><div className="mono mb-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{l}</div><div className="mono text-[20px] font-semibold">{v}</div><div className="mono mt-1 text-[10px] text-ink-4">{d}</div></div>))}</div>
    <div className="border border-line bg-paper p-5"><div className="mono mb-4 text-[10px] uppercase tracking-[0.1em] text-ink-4">расходы по категориям</div>
      {CAT.map(([n,v,w],i)=>(<div key={i} className="mb-3"><div className="mb-1 flex justify-between text-[12.5px]"><span className="font-medium">{n}</span><span className="mono">{v}</span></div><div className="h-2 bg-paper-3"><div className="h-full bg-ink" style={{width:`${w}%`}}/></div></div>))}
    </div>
  </div></>);}
