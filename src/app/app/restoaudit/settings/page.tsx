import { AppBar } from "@/components/chrome/AppBar";
const OPT:[string,string,boolean][]=[["Авто-sync с Procurement","импорт накладных из NEXX",true],["Алерты аномалий цен","при росте >10%",true],["Daily digest","сводка на почту",true],["Связь с меню (Syrve)","food cost по блюдам",true],["Weekly COG отчёт","PDF на почту",false]];
export default function Page(){return(<><AppBar name="RestoAudit.ai" tagline="cloud aiaas · syrve + nexx" /><div className="px-6 py-6 max-w-[680px]">
  <h1 className="text-[24px] font-medium tracking-[-0.02em]">Правила и настройки</h1>
  <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">источники данных, алерты, отчёты</div>
  <div className="border border-line bg-paper">{OPT.map(([t,d,on],i)=>(<div key={i} className="flex items-center justify-between border-b border-line px-4 py-3.5 last:border-b-0"><div><div className="text-[13px] font-medium">{t}</div><div className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">{d}</div></div><span className={`flex h-5 w-9 items-center ${on?"justify-end bg-ai":"justify-start bg-paper-3"} px-0.5`}><span className="h-4 w-4 bg-paper"/></span></div>))}</div>
    </div>
    </>
  );
}
