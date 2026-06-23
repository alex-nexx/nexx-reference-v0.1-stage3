import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";
const I:[string,string,"pos"|"ink"][]=[["Syrve POS","one-way · Syrve → NEXX","pos"],["1С Бухгалтерия","backend-движок","pos"],["PEPPOL","e-invoicing","ink"],["Telema EDI","обмен накладными","ink"],["Stripe","платежи","pos"],["Paynt","эквайринг","ink"]];
export default function Page(){return(<><HintBar ctx="Настройки · Интеграции · E3" url="app.nexx.business/settings/integrations"/>
  <div className="px-6 py-6 max-w-[760px]"><h1 className="text-[22px] font-medium tracking-[-0.02em]">Интеграции</h1><div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">ERP, POS, платежи, EDI</div>
    <div className="grid grid-cols-2 gap-3">{I.map(([n,d,tone],i)=>(<div key={i} className="flex items-center gap-3 border border-line bg-paper p-4"><span className="flex h-9 w-9 items-center justify-center border border-line bg-paper-2 text-[11px] font-semibold">{n.slice(0,2)}</span><div className="flex-1"><div className="text-[13px] font-semibold">{n}</div><div className="mono text-[9px] uppercase tracking-[0.04em] text-ink-4">{d}</div></div><StatusTag tone={tone}>{tone==="pos"?"вкл":"настроить"}</StatusTag></div>))}</div>
  </div></>);}
