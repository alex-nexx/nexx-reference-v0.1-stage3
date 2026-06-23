import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
const TEAM:[string,string,string,"pos"|"warn"][]=[["Konstantin T.","CEO · admin","полный доступ","pos"],["Anna R.","Менеджер закупок","Procurement","pos"],["Igor M.","Шеф-повар","Kitchen · RestoAudit","pos"],["Maria K.","Официант","смены","warn"]];
export default function Page(){return(<><HintBar ctx="People · B3" url="app.nexx.business/people" right="12 сотрудников"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">People</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">команда · роли · смены · 2 заявки на отпуск</div>
    <div className="border border-line bg-paper">{TEAM.map(([n,r,a,tone],i)=>(<div key={i} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0"><span className="flex h-8 w-8 items-center justify-center bg-ink text-[11px] font-semibold text-paper">{n.split(' ').map(x=>x[0]).join('')}</span><div className="flex-1"><div className="text-[13px] font-semibold">{n}</div><div className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">{r}</div></div><span className="mono text-[11px] text-ink-4">{a}</span><StatusTag tone={tone}>{tone==="pos"?"активен":"смена"}</StatusTag></div>))}</div>
  </div></>);}
