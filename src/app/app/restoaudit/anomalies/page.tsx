import { AppBar } from "@/components/chrome/AppBar";
const A:[string,string,string][]=[["SIA RODANS · куриное филе","€10.50 → €14.00/кг (+33%) за 14 дней","+€87/мес"],["Лосось · морепродукты","+18% за месяц · маржа меню 62% → 53%","−9pp"],["Оливковое масло","SIA AMBER €38 vs SANITEX €34 (−9.5%)","−€96/мес"]];
export default function Page(){return(<><AppBar name="RestoAudit.ai" tagline="cloud aiaas · syrve + nexx" /><div className="px-6 py-6">
  <h1 className="text-[24px] font-medium tracking-[-0.02em]">Аномалии цен</h1>
  <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">3 новые за 24 часа · отслеживание роста цен</div>
  <div className="border border-line bg-paper">{A.map(([t,s,v],i)=>(<div key={i} className="flex items-start justify-between gap-4 border-b border-line px-4 py-4 last:border-b-0"><div className="flex items-start gap-2"><span className="mt-1 h-2 w-2 flex-shrink-0 bg-neg"/><div><div className="text-[13px] font-semibold">{t}</div><div className="mono mt-0.5 text-[11px] text-ink-4">{s}</div></div></div><span className="mono whitespace-nowrap text-[13px] font-semibold text-neg">{v}</span></div>))}</div>
    </div>
    </>
  );
}
