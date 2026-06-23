import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
const ROWS:[string,string,string,string,"pos"|"warn"|"neg"][]=[["INV-2042","SIA REATON FOOD","27 may","€ 1,248.00","pos"],["INV-2041","SIA SANITEX","27 may","€ 3,420.50","pos"],["INV-2040","SIA RODANS","26 may","€ 845.20","neg"],["INV-2039","SIA AMBER","25 may","€ 2,150.00","warn"],["INV-2038","SIA STANBEV","24 may","€ 980.00","pos"]];
const L={pos:"проведена",warn:"к оплате",neg:"расхождение"} as const;
export default function Page(){return(<><HintBar ctx="Procurement · Накладные" url="app.nexx.business/procurement/invoices" right="142 за период"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Накладные</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">входящие e-invoice · экспорт в 1С</div>
    <div className="border border-line bg-paper"><div className="mono grid grid-cols-[120px_1fr_120px_130px_120px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4"><span>Накладная</span><span>Поставщик</span><span>Дата</span><span>Сумма</span><span>Статус</span></div>
      {ROWS.map(([no,sup,d,sum,tone],i)=>(<div key={i} className="grid grid-cols-[120px_1fr_120px_130px_120px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0 hover:bg-paper-2"><span className="mono">{no}</span><span className="font-medium">{sup}</span><span className="mono text-ink-4">{d}</span><span className="mono font-semibold">{sum}</span><StatusTag tone={tone}>{L[tone]}</StatusTag></div>))}</div>
  </div></>);}
