import { Badge, Button } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
export default function Page(){return(<>
  <HintBar ctx="App Market · RestoAudit · AM2" url="nexx.business/app-market/restoaudit"/>
  <div className="mx-auto max-w-shell px-6 py-8">
    <div className="flex items-start gap-5">
      <span className="flex h-20 w-20 items-center justify-center bg-ai text-[28px] font-semibold text-paper">R</span>
      <div className="flex-1"><div className="mb-1 flex items-center gap-3"><h1 className="text-[26px] font-medium tracking-[-0.02em]">RestoAudit.ai</h1><Badge tone="ai">Analytics · COG</Badge></div><p className="max-w-[620px] text-[13px] leading-relaxed text-ink-3">Cloud AIaaS поверх Syrve и NEXX Procurement. Контроль себестоимости, аномалии цен, маржа меню. MVP: 6 компаний, 4,000+ накладных, 99% точность AI.</p></div>
      <Button>Подключить → € 49/мес</Button>
    </div>
    <div className="mt-6 grid grid-cols-4 gap-3">{[["Накладных","4,000+"],["Точность AI","99%"],["Компаний","6"],["Экономия","€18,420"]].map(([k,v])=>(<div key={k} className="border border-line bg-paper p-4"><div className="mono mb-1 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{k}</div><div className="mono text-[20px] font-semibold">{v}</div></div>))}</div>
    <div className="mt-6 border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">возможности</div>{["COG-контроль по накладным","Аномалии цен поставщиков","Сравнение поставщиков","Маржа меню и рекомендации","Auto-sync с NEXX Procurement"].map((f)=>(<div key={f} className="flex items-center gap-2 border-b border-line px-4 py-2.5 text-[13px] last:border-b-0"><span className="text-ai">◈</span>{f}</div>))}</div>
  </div></>);}
