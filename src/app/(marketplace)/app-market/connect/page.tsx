import { Button } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
const STEPS=[["01","Выбор плана","€49/мес · Pro"],["02","Доступ к данным","Procurement · накладные"],["03","Подключение Syrve","one-way · Syrve → app"],["04","Готово","sync запущен"]];
export default function Page(){return(<>
  <HintBar ctx="App Market · Wizard подключения · AM3" url="nexx.business/app-market/restoaudit/connect"/>
  <div className="mx-auto max-w-[680px] px-6 py-10">
    <h1 className="mb-1 text-[24px] font-medium tracking-[-0.02em]">Подключение RestoAudit.ai</h1>
    <div className="mono mb-6 text-[11px] uppercase tracking-[0.05em] text-ink-4">4 шага · ~ 3 минуты</div>
    <div className="border border-line">{STEPS.map(([n,t,s],i)=>(<div key={i} className={`flex items-center gap-4 border-b border-line px-5 py-4 last:border-b-0 ${i===1?"bg-paper-2":""}`}><span className={`mono flex h-7 w-7 items-center justify-center text-[12px] ${i===0?"bg-pos text-paper":i===1?"bg-ink text-paper":"border border-line text-ink-4"}`}>{i===0?"✓":n}</span><div className="flex-1"><div className="text-[13.5px] font-semibold">{t}</div><div className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">{s}</div></div></div>))}</div>
    <Button className="mt-5 w-full justify-center">Продолжить → доступ к данным</Button>
  </div></>);}
