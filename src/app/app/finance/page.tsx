import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
const M=[["P&L / мес","€11,400","↑ +9%"],["К оплате","€6,240","7 счетов"],["Просрочено","€0","—"],["PEPPOL","не активен","5 дней"]];
const TODO:[string,string,"neg"|"warn"][]=[["PEPPOL не активирован — обязателен с 2026","compliance","neg"],["7 счетов к оплате на этой неделе","payables","warn"],["VID декларация за май","до 15 jun","warn"]];
export default function Page(){return(<><HintBar ctx="Finance & Compliance · B4" url="app.nexx.business/finance" right="требует внимания"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Finance &amp; Compliance</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">P&L, e-invoicing, налоги, PEPPOL</div>
    <div className="mb-6 grid grid-cols-4 gap-3">{M.map(([l,v,d],i)=>(<div key={i} className={`border bg-paper p-4 ${i===3?"border-neg":"border-line"}`}><div className="mono mb-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{l}</div><div className={`mono text-[20px] font-semibold ${i===3?"text-neg":""}`}>{v}</div><div className="mono mt-1 text-[10px] text-ink-4">{d}</div></div>))}</div>
    <div className="border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">требует внимания</div>{TODO.map(([t,s,tone],i)=>(<div key={i} className="flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0"><div className="flex items-center gap-2"><span className={`h-2 w-2 ${tone==="neg"?"bg-neg":"bg-warn"}`}/><span className="text-[13px] font-medium">{t}</span></div><StatusTag tone={tone}>{s}</StatusTag></div>))}</div>
  </div></>);}
