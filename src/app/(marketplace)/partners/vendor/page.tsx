import { Badge, Button } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
export default function Page(){return(<>
  <HintBar ctx="Vendor config · VC1" url="app.nexx.business/vendor" right="app vendor · iths"/>
  <div className="mx-auto max-w-shell px-6 py-8">
    <div className="mb-5 flex items-center justify-between border border-vendor bg-vendor-soft px-5 py-3"><span className="mono text-[11px] font-semibold uppercase tracking-[0.06em] text-vendor">режим app vendor · ITHS</span><span className="mono text-[11px] text-ink-3">1,240 подписчиков · €27,360 payout / мес</span></div>
    <h1 className="mb-5 text-[24px] font-medium tracking-[-0.02em]">Vendor · конфигурация приложений</h1>
    <div className="border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">ваши приложения · 3</div>
      {[["RestoAudit.ai","820 подписчиков","€19,024 / мес","published"],["CalcBuilder","340 подписчиков","€5,168 / мес","published"],["PriceWatcher","80 подписчиков","€1,536 / мес","beta"]].map(([n,s,p,st],i)=>(<div key={i} className="grid grid-cols-[1fr_140px_120px_90px] items-center gap-2 border-b border-line px-4 py-3 last:border-b-0"><span className="text-[13px] font-semibold">{n}</span><span className="mono text-[11px] text-ink-4">{s}</span><span className="mono text-[13px] font-semibold text-vendor">{p}</span><Badge tone={st==="beta"?"warn":"pos"}>{st}</Badge></div>))}
    </div>
    <Button className="mt-5">+ Опубликовать приложение</Button>
  </div></>);}
