import { AppBar } from "@/components/chrome/AppBar";
const M:[string,string,string,string,"pos"|"warn"|"neg"][]=[["Стейк рибай","€28","€11.20","60%","pos"],["Лосось гриль","€22","€10.30","53%","warn"],["Паста карбонара","€14","€3.80","73%","pos"],["Салат Цезарь","€12","€5.90","51%","warn"],["Тартар","€18","€9.40","48%","neg"]];
export default function Page(){return(<><AppBar name="RestoAudit.ai" tagline="cloud aiaas · syrve + nexx" /><div className="px-6 py-6">
  <h1 className="text-[24px] font-medium tracking-[-0.02em]">Маржа меню</h1>
  <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">food cost и маржа по блюдам · авто из накладных</div>
  <div className="border border-line bg-paper"><div className="mono grid grid-cols-[1fr_90px_110px_90px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4"><span>Блюдо</span><span>Цена</span><span>Food cost</span><span>Маржа</span></div>
    {M.map(([n,p,fc,m,tone],i)=>(<div key={i} className="grid grid-cols-[1fr_90px_110px_90px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0"><span className="font-medium">{n}</span><span className="mono">{p}</span><span className="mono text-ink-4">{fc}</span><span className={`mono font-semibold ${tone==="neg"?"text-neg":tone==="warn"?"text-warn":"text-pos"}`}>{m}</span></div>))}</div>
    </div>
    </>
  );
}
