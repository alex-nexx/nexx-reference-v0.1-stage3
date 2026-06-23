import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
const ROWS:[string,string,string,string,"pos"|"warn"|"neg"][]=[
  ["INV-2042","SIA REATON FOOD","ORD-0042","€ 1,248.00","warn"],["INV-2041","SIA SANITEX","ORD-0041","€ 3,420.50","pos"],
  ["INV-2040","SIA RODANS","ORD-0040","€ 845.20 / €798.00","neg"],["INV-2039","SIA AMBER","ORD-0039","€ 2,150.00","pos"]];
const L={pos:"Сверено",warn:"Ожидает",neg:"Расхождение"} as const;
export default function Page(){return(<><HintBar ctx="Procurement · Приёмка / сверки" url="app.nexx.business/procurement/recon" right="3 ожидают · 1 расхождение"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Приёмка и сверки</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">накладные vs заказы · авто-сверка AI</div>
    <div className="border border-line bg-paper">
      <div className="mono grid grid-cols-[110px_1fr_120px_180px_120px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4"><span>Накладная</span><span>Поставщик</span><span>Заказ</span><span>Сумма</span><span>Статус</span></div>
      {ROWS.map(([no,sup,ord,sum,tone],i)=>(<div key={i} className="grid grid-cols-[110px_1fr_120px_180px_120px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0 hover:bg-paper-2"><span className="mono">{no}</span><span className="font-medium">{sup}</span><span className="mono text-ink-4">{ord}</span><span className="mono">{sum}</span><span><StatusTag tone={tone}>{L[tone]}</StatusTag></span></div>))}
    </div>
  </div></>);}
