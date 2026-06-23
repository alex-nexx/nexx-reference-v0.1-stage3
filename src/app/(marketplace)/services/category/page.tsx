import { Badge, SectionHead } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
const SVCS: [string,string,string,string,string][] = [["BA","SIA BalticAccount","Бухгалтерия","от € 280/мес","4.8"],["IT","ITHS · AI Resto Architect","IT · AI","от € 60/час","5.0"],["IB","SIA IT Baltic Hub","IT и POS","от € 60/час","4.7"],["AC","SIA AccountPro","Бухгалтерия","от € 240/мес","4.5"]];
export default function Page(){return(<>
  <HintBar ctx="Каталог услуг · Категория · PS2" url="nexx.business/services/accounting" right="320 услуг · 46 провайдеров услуг"/>
  <div className="mx-auto grid max-w-shell grid-cols-[252px_1fr]">
    <aside className="min-h-[700px] border-r border-line bg-paper px-3.5 py-4">
      <div className="mono mb-2 text-[10px] uppercase tracking-[0.1em] text-ink-4">Категории услуг</div>
      <div className="mb-3 flex items-center gap-2 border border-line bg-paper-2 px-2.5 py-2"><span className="flex h-3.5 w-3.5 items-center justify-center bg-ink text-[10px] text-paper">✓</span><span className="flex-1 text-[12.5px] font-semibold">Все категории</span><span className="mono text-[10px] text-ink-4">340+</span></div>
      <div className="flex items-center bg-paper-2 px-2 py-1.5 text-[12px] font-semibold shadow-[inset_2px_0_0_theme(colors.ink.DEFAULT)]"><span className="flex-1">Бухгалтерия и налоги</span><span className="mono mr-1 text-[13px]">▾</span><span className="mono text-ink-4">320</span></div>
      {[["Учёт и отчётность","180"],["Зарплата","60"],["VID · декларации","50"],["Аудит","30"]].map(([n,c])=>(<div key={n} className="flex items-center py-1.5 pl-6 pr-2 text-[12px]"><span className="flex-1">{n}</span><span className="mono text-ink-4">{c}</span></div>))}
    </aside>
    <div className="px-6 py-6">
      <h1 className="text-[22px] font-medium tracking-[-0.02em]">Бухгалтерия и налоги</h1>
      <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">320 услуг · 46 провайдеров услуг · цены в EUR</div>
      <SectionHead eyebrow="провайдеры услуг категории" title="Все провайдеры услуг · 46" link="Сортировка: рейтинг →"/>
      <div className="grid grid-cols-3 gap-3">
        {SVCS.map(([l,n,c,p,r],i)=>(<div key={i} className="border border-line bg-paper p-4"><div className="mb-3.5 flex gap-2.5"><span className="flex h-10 w-10 items-center justify-center border border-line bg-paper-2 text-[13px] font-semibold">{l}</span><div><div className="text-[13.5px] font-semibold">{n}</div><div className="mono mt-1 text-[9px] uppercase tracking-[0.05em] text-ink-4">{c}</div></div></div><div className="flex items-center justify-between border-t border-line pt-3"><span className="mono text-[14px] font-semibold text-svc">{p}</span><span className="mono text-[11px] text-ink-3">★ {r}</span></div></div>))}
      </div>
    </div>
  </div></>);}
