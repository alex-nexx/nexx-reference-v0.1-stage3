import { HintBar } from "@/components/chrome/ScreenNav";
import { Badge, Button } from "@/components/ui";
const M=[["Выручка / мес","€28,400","↑ +12%"],["Активных проектов","12","8 регулярных"],["MRR подписки","€18,200","+€800 net"],["Новые RFQ · 7д","5","↑ +2"]];
const RFQ:[string,string,string][]=[["SIA Gobi · IT-аудит","budget €3,500 · 14d","new"],["SIA Mirastyle · cloud migration","budget €12,000 · 6w","new"],["SIA Catch · SMM 3 мес","budget €1,800 · 7d","new"]];
export default function Page(){return(<><HintBar ctx="Sales · Service Provider mode · SP1" url="app.nexx.business/service-sales" right="service mode"/>
  <div className="px-6 py-6">
    <div className="mb-5 flex items-center justify-between border border-svc bg-svc-soft px-5 py-3"><span className="mono text-[11px] font-semibold uppercase tracking-[0.06em] text-svc">Sales работает в режиме Service Provider</span><span className="mono text-[11px] text-ink-3">8 активных услуг · 12 проектов · 5 RFQ</span></div>
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Sales · продажи услуг</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">не SKU-каталог · technical services · billable hours</div>
    <div className="mb-6 grid grid-cols-4 gap-3">{M.map(([l,v,d],i)=>(<div key={i} className="border border-line bg-paper p-4"><div className="mono mb-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{l}</div><div className="mono text-[20px] font-semibold">{v}</div><div className="mono mt-1 text-[10px] text-ink-4">{d}</div></div>))}</div>
    <div className="border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">входящие RFQ · запросы предложений</div>
      {RFQ.map(([t,m,tag],i)=>(<div key={i} className="flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0"><div><div className="text-[13px] font-semibold">{t}</div><div className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">{m}</div></div><div className="flex items-center gap-3"><Badge tone="svc">{tag}</Badge><Button>Отправить proposal</Button></div></div>))}
    </div>
  </div></>);}
