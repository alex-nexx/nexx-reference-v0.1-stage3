import Link from "next/link";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
const M:[string,string,string,string][]=[["Запросы на подключение","3","ожидают","/app/sales/requests"],["Новых заказов","2","требуют подтв.","/app/sales/orders"],["Активных покупателей","12","↑ +2","/app/sales/buyers"],["Выручка / 30д","€41,200","↑ +8.1%","/app/sales"]];
const ORD:[string,string,string,"warn"|"pos"][]=[["SO-0184","SIA Catering Pro","€ 840.00","warn"],["SO-0183","SIA Event Force","€ 1,240.00","warn"],["SO-0182","SIA HoReCa Express","€ 480.00","pos"],["SO-0181","SIA Coffee Lab","€ 320.00","pos"]];
export default function Page(){return(<><HintBar ctx="Sales · Overview · B1" url="app.nexx.business/sales" right="supplier mode · 30 дней"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Sales · Overview</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">что продаю и кому · b2b-листинг · 30 дней</div>
    <div className="mb-6 border border-ink bg-ink px-5 py-3 text-paper"><span className="mono text-[10px] uppercase tracking-[0.08em] text-edge">b2b network effect</span><div className="text-[14px] font-medium">Procurement одной компании = Sales другой. Ваш листинг видят 2,840 компаний.</div></div>
    <div className="mb-6 grid grid-cols-4 gap-3">{M.map(([l,v,d,href],i)=>(<Link key={i} href={href} className="border border-line bg-paper p-4 hover:border-ink"><div className="mono mb-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{l}</div><div className="mono text-[20px] font-semibold">{v}</div><div className="mono mt-1 text-[10px] text-ink-4">{d}</div></Link>))}</div>
    <div className="border border-line bg-paper"><div className="mono flex items-center justify-between border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4"><span>входящие заказы · 4 ожидают</span><Link href="/app/sales/orders" className="text-edge hover:underline">все заказы →</Link></div>
      {ORD.map(([no,c,sum,tone],i)=>(<Link key={i} href="/app/sales/orders/detail" className="grid grid-cols-[100px_1fr_120px_120px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0 hover:bg-paper-2"><span className="mono text-edge">{no}</span><span className="font-medium">{c}</span><span className="mono font-semibold">{sum}</span><span><StatusTag tone={tone}>{tone==="warn"?"треб. подтв":"принят"}</StatusTag></span></Link>))}
    </div>
  </div></>);}
