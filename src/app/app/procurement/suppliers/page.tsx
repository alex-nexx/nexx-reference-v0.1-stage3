import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
const ROWS:[string,string,string,string,"pos"|"warn"][]=[
  ["SIA REATON FOOD","мясо, рыба","42 заказа","€ 18,400","pos"],["SIA SANITEX","Promocash","28","€ 12,100","pos"],
  ["SIA RODANS","мясо","18","€ 8,200","warn"],["SIA AMBER DISTRIBUTION","алкоголь","12","€ 5,400","pos"],["AS Konig Distribution","напитки","9","€ 3,100","pos"]];
export default function Page(){return(<><HintBar ctx="Procurement · Поставщики" url="app.nexx.business/procurement/suppliers" right="8 подключено"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Поставщики</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">8 подключённых · история заказов</div>
    <div className="border border-line bg-paper">
      <div className="mono grid grid-cols-[1fr_140px_100px_120px_90px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4"><span>Поставщик</span><span>Категория</span><span>Заказов</span><span>Оборот</span><span>Статус</span></div>
      {ROWS.map(([n,c,o,t,tone],i)=>(<div key={i} className="grid grid-cols-[1fr_140px_100px_120px_90px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0 hover:bg-paper-2"><span className="font-semibold">{n}</span><span className="mono text-[11px] text-ink-4">{c}</span><span className="mono">{o}</span><span className="mono font-semibold">{t}</span><span><StatusTag tone={tone}>{tone==="pos"?"актив":"редко"}</StatusTag></span></div>))}
    </div>
  </div></>);}
