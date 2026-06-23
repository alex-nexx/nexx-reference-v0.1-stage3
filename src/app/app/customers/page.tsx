import { HintBar } from "@/components/chrome/ScreenNav";
const M=[["Гостей / мес","1,840","↑ +6%"],["Резерваций","320","↑ +12"],["Средний чек","€38","↑ +3%"],["Возвраты гостей","42%","↑ +2pp"]];
const RES:[string,string,string][]=[["Сегодня 19:00","Birzulis · 4 чел","зал"],["Сегодня 20:30","Event Force · 12 чел","банкет"],["Завтра 13:00","Lunch group · 6 чел","терраса"]];
export default function Page(){return(<><HintBar ctx="Customers · B2" url="app.nexx.business/customers" right="b2c · резервации"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Customers</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">гости, резервации, лояльность</div>
    <div className="mb-6 grid grid-cols-4 gap-3">{M.map(([l,v,d],i)=>(<div key={i} className="border border-line bg-paper p-4"><div className="mono mb-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{l}</div><div className="mono text-[20px] font-semibold">{v}</div><div className="mono mt-1 text-[10px] text-ink-4">{d}</div></div>))}</div>
    <div className="border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">ближайшие резервации</div>{RES.map(([t,g,z],i)=>(<div key={i} className="flex items-center justify-between border-b border-line px-4 py-3 text-[13px] last:border-b-0"><span className="mono text-ink-4">{t}</span><span className="flex-1 px-4 font-medium">{g}</span><span className="mono text-[11px] text-ink-4">{z}</span></div>))}</div>
  </div></>);}
