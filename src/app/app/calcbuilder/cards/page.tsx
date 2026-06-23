import { AppBar } from "@/components/chrome/AppBar";
import { HintBar } from "@/components/chrome/ScreenNav";
const ING:[string,string,string,string][]=[["Говядина рибай","220 г","€32.50/кг","€7.15"],["Масло сливочное","20 г","€8.90/кг","€0.18"],["Соль, перец","5 г","—","€0.05"],["Гарнир (картофель)","150 г","€1.20/кг","€0.18"],["Соус демиглас","40 г","€18.00/кг","€0.72"]];
export default function Page(){return(<>
  <AppBar name="CalcBuilder" tagline="калькуляции · тех-карты · маржа"/>
  <HintBar ctx="CalcBuilder · Тех-карты" url="app.nexx.business/calcbuilder/cards"/>
  <div className="px-6 py-6 max-w-[760px]">
    <h1 className="text-[24px] font-medium tracking-[-0.02em]">Тех-карта · Стейк рибай</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">состав, выход, себестоимость · цены из накладных</div>
    <div className="border border-line bg-paper"><div className="mono grid grid-cols-[1fr_90px_120px_90px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4"><span>Ингредиент</span><span>Норма</span><span>Цена</span><span>Стоимость</span></div>
      {ING.map(([n,q,p,c],i)=>(<div key={i} className="grid grid-cols-[1fr_90px_120px_90px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0"><span className="font-medium">{n}</span><span className="mono text-ink-4">{q}</span><span className="mono text-ink-4">{p}</span><span className="mono font-semibold">{c}</span></div>))}
      <div className="flex justify-between bg-paper-2 px-4 py-3 text-[13px]"><span className="font-semibold">Итого food cost</span><span className="mono font-semibold">€ 8.28</span></div>
    </div>
  </div></>);}
