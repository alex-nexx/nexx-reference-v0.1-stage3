import { AppBar } from "@/components/chrome/AppBar";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
const ROWS:[string,string,string,string,"pos"|"warn"|"neg"][]=[["Стейк рибай","320 г","€11.20","60%","pos"],["Паста карбонара","280 г","€3.80","73%","pos"],["Салат Цезарь","240 г","€5.90","51%","warn"],["Лосось гриль","260 г","€10.30","53%","warn"],["Тартар","180 г","€9.40","48%","neg"]];
export default function Page(){return(<>
  <AppBar name="CalcBuilder" tagline="калькуляции · тех-карты · маржа"/>
  <HintBar ctx="CalcBuilder · Калькуляции" url="app.nexx.business/calcbuilder" right="48 калькуляций"/>
  <div className="px-6 py-6">
    <h1 className="text-[24px] font-medium tracking-[-0.02em]">Калькуляции</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">себестоимость блюд из цен закупок · auto-sync с procurement</div>
    <div className="border border-line bg-paper"><div className="mono grid grid-cols-[1fr_90px_110px_90px_90px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4"><span>Блюдо</span><span>Выход</span><span>Food cost</span><span>Маржа</span><span>Статус</span></div>
      {ROWS.map(([n,o,fc,m,tone],i)=>(<div key={i} className="grid grid-cols-[1fr_90px_110px_90px_90px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0 hover:bg-paper-2"><span className="font-medium">{n}</span><span className="mono text-ink-4">{o}</span><span className="mono">{fc}</span><span className={`mono font-semibold ${tone==="neg"?"text-neg":tone==="warn"?"text-warn":"text-pos"}`}>{m}</span><StatusTag tone={tone}>{tone==="pos"?"ок":tone==="warn"?"низкая":"убыток"}</StatusTag></div>))}</div>
  </div></>);}
