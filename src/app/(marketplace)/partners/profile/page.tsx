import { Badge, Button } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
export default function Page(){return(<>
  <HintBar ctx="Карточка партнёра · PH2" url="nexx.business/partners/paynt"/>
  <div className="mx-auto max-w-shell px-6 py-8">
    <div className="flex items-start gap-5"><span className="flex h-16 w-16 items-center justify-center bg-partner text-[20px] font-semibold text-paper">PT</span><div className="flex-1"><div className="mb-1 flex items-center gap-3"><h1 className="text-[24px] font-medium tracking-[-0.02em]">Paynt</h1><Badge tone="partner">партнёр · эквайринг</Badge></div><p className="max-w-[600px] text-[13px] leading-relaxed text-ink-3">Эквайринг и платёжные терминалы для HoReCa. Интеграция с NEXX и Syrve POS, единая сверка платежей и заказов.</p></div><Button>Подключить интеграцию</Button></div>
    <div className="mt-6 grid grid-cols-3 gap-3">{[["Комиссия","от 0.9%"],["Терминалы","Android · SoftPOS"],["Интеграция","Syrve · NEXX"]].map(([k,v])=>(<div key={k} className="border border-line bg-paper p-4"><div className="mono mb-1 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{k}</div><div className="text-[14px] font-semibold">{v}</div></div>))}</div>
  </div></>);}
