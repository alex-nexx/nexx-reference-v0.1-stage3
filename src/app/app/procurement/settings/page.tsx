import { HintBar } from "@/components/chrome/ScreenNav";
const OPT:[string,string,boolean][]=[["Авто-сверка накладных","AI сверяет накладную с заказом",true],["Алерты по ценам","уведомлять при росте цены >10%",true],["Авто-подтверждение","заказы <€500 без подтверждения",false],["Дублирование в 1С","экспорт принятых накладных",true]];
export default function Page(){return(<><HintBar ctx="Procurement · Настройки" url="app.nexx.business/procurement/settings"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Настройки домена</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">правила приёмки и автоматизация</div>
    <div className="border border-line bg-paper">{OPT.map(([t,d,on],i)=>(<div key={i} className="flex items-center justify-between border-b border-line px-4 py-3.5 last:border-b-0"><div><div className="text-[13px] font-medium">{t}</div><div className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">{d}</div></div><span className={`flex h-5 w-9 items-center ${on?"justify-end bg-pos":"justify-start bg-paper-3"} px-0.5`}><span className="h-4 w-4 bg-paper"/></span></div>))}</div>
  </div></>);}
