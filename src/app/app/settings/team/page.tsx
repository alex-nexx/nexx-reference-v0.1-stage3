import { HintBar } from "@/components/chrome/ScreenNav";
import { Button, StatusTag } from "@/components/ui";
const T:[string,string,string][]=[["Konstantin T.","admin","k@gobi.lv"],["Anna R.","manager","anna@gobi.lv"],["Igor M.","kitchen","igor@gobi.lv"],["Maria K.","staff","maria@gobi.lv"]];
export default function Page(){return(<><HintBar ctx="Настройки · Команда · E2" url="app.nexx.business/settings/team"/>
  <div className="px-6 py-6 max-w-[760px]"><div className="mb-5 flex items-center justify-between"><div><h1 className="text-[22px] font-medium tracking-[-0.02em]">Команда</h1><div className="mono mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">12 сотрудников · роли и доступы</div></div><Button>+ Пригласить</Button></div>
    <div className="border border-line bg-paper">{T.map(([n,r,e],i)=>(<div key={i} className="grid grid-cols-[1fr_120px_1fr_90px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0"><span className="font-semibold">{n}</span><span className="mono uppercase text-[10px] text-ink-4">{r}</span><span className="mono text-ink-4">{e}</span><StatusTag tone="pos">активен</StatusTag></div>))}</div>
  </div></>);}
