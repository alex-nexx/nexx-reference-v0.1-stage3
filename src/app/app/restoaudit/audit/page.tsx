import { AppBar } from "@/components/chrome/AppBar";
import { StatusTag } from "@/components/ui";
const ROWS:[string,string,string,"pos"|"warn"|"neg"][]=[["INV-2042","SIA REATON FOOD","42 позиции · €1,248","pos"],["INV-2041","SIA SANITEX","12 · €3,420","pos"],["INV-2040","SIA RODANS","5 · €845","neg"],["INV-2039","SIA AMBER","14 · €2,150","warn"]];
const L={pos:"ок",warn:"проверить",neg:"аномалия"} as const;
export default function Page(){return(<><AppBar name="RestoAudit.ai" tagline="cloud aiaas · syrve + nexx" /><div className="px-6 py-6">
  <h1 className="text-[24px] font-medium tracking-[-0.02em]">Аудит закупок</h1>
  <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">4,000+ накладных · AI-разбор позиций · 99% точность</div>
  <div className="border border-line bg-paper"><div className="mono grid grid-cols-[110px_1fr_220px_100px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4"><span>Накладная</span><span>Поставщик</span><span>Состав</span><span>AI</span></div>
    {ROWS.map(([no,sup,c,tone],i)=>(<div key={i} className="grid grid-cols-[110px_1fr_220px_100px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0"><span className="mono">{no}</span><span className="font-medium">{sup}</span><span className="mono text-[11px] text-ink-4">{c}</span><StatusTag tone={tone}>{L[tone]}</StatusTag></div>))}</div>
    </div>
    </>
  );
}
