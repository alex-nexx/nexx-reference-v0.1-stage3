import { AppBar } from "@/components/chrome/AppBar";
import { HintBar } from "@/components/chrome/ScreenNav";
const M:[string,string,number,"pos"|"warn"|"neg"][]=[["Паста карбонара","73%",73,"pos"],["Стейк рибай","60%",60,"pos"],["Лосось гриль","53%",53,"warn"],["Салат Цезарь","51%",51,"warn"],["Тартар","48%",48,"neg"]];
export default function Page(){return(<>
  <AppBar name="CalcBuilder" tagline="калькуляции · тех-карты · маржа"/>
  <HintBar ctx="CalcBuilder · Маржа блюд" url="app.nexx.business/calcbuilder/margin"/>
  <div className="px-6 py-6 max-w-[760px]">
    <h1 className="text-[24px] font-medium tracking-[-0.02em]">Маржа блюд</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">рентабельность по меню · цель ≥ 55%</div>
    <div className="border border-line bg-paper p-5">{M.map(([n,m,w,tone],i)=>(<div key={i} className="mb-3"><div className="mb-1 flex justify-between text-[12.5px]"><span className="font-medium">{n}</span><span className={`mono font-semibold ${tone==="neg"?"text-neg":tone==="warn"?"text-warn":"text-pos"}`}>{m}</span></div><div className="h-2 bg-paper-3"><div className={`h-full ${tone==="neg"?"bg-neg":tone==="warn"?"bg-warn":"bg-pos"}`} style={{width:`${w}%`}}/></div></div>))}</div>
  </div></>);}
