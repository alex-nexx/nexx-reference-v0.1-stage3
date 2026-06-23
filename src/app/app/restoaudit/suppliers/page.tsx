import { AppBar } from "@/components/chrome/AppBar";
const C:[string,string,string,string][]=[["Оливковое масло 5л","SIA AMBER","€38.00","€34.40 (SANITEX) −9.5%"],["Куриное филе","SIA RODANS","€14.00","€11.20 (REATON) −20%"],["Лосось","SIA SALAS ZIVIS","€22.80","€21.40 (Helsfud) −6%"]];
export default function Page(){return(<><AppBar name="RestoAudit.ai" tagline="cloud aiaas · syrve + nexx" /><div className="px-6 py-6">
  <h1 className="text-[24px] font-medium tracking-[-0.02em]">Сравнение поставщиков</h1>
  <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">та же позиция дешевле у другого поставщика</div>
  <div className="border border-line bg-paper"><div className="mono grid grid-cols-[1fr_160px_110px_220px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4"><span>Позиция</span><span>Текущий</span><span>Цена</span><span>Лучшая альтернатива</span></div>
    {C.map(([p,s,pr,alt],i)=>(<div key={i} className="grid grid-cols-[1fr_160px_110px_220px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0"><span className="font-medium">{p}</span><span className="mono text-[11px] text-ink-4">{s}</span><span className="mono">{pr}</span><span className="mono text-[11px] text-pos">{alt}</span></div>))}</div>
    </div>
    </>
  );
}
