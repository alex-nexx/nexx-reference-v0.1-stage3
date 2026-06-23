import { HintBar } from "@/components/chrome/ScreenNav";
import { Button } from "@/components/ui";
const ROWS:[string,string,string][]=[["май 2026","NEXX Pro + RestoAudit","€ 98.00"],["апр 2026","NEXX Pro + RestoAudit","€ 98.00"],["мар 2026","NEXX Pro","€ 49.00"]];
export default function Page(){return(<><HintBar ctx="Настройки · Биллинг · E4" url="app.nexx.business/settings/billing"/>
  <div className="px-6 py-6 max-w-[760px]"><h1 className="text-[22px] font-medium tracking-[-0.02em]">Биллинг</h1><div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">подписки и платежи</div>
    <div className="mb-5 flex items-center justify-between border border-ink bg-ink px-5 py-4 text-paper"><div><div className="mono text-[10px] uppercase tracking-[0.08em] text-ink-5">текущий план</div><div className="text-[16px] font-semibold">NEXX Pro + RestoAudit · €98 / мес</div></div><button className="btn-fx border border-paper/40 px-4 py-2 text-[12.5px] font-medium text-paper hover:bg-paper hover:text-ink">Сменить план</button></div>
    <div className="mb-5 border border-line bg-paper p-5">
      <div className="mono mb-3 text-[10px] uppercase tracking-[0.1em] text-ink-4">банковские реквизиты · IBAN компании</div>
      <div className="grid grid-cols-[1fr_220px] gap-3">
        <div><label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">IBAN</label><input placeholder="LV.. (введите вручную)" className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" /></div>
        <div><label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">Банк</label><input defaultValue="Swedbank" className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" /></div>
      </div>
      <p className="mono mt-2 text-[10px] uppercase tracking-[0.04em] text-ink-4">IBAN указывается для каждой компании после регистрации · для счетов и выплат</p>
      <Button className="mt-3">Сохранить реквизиты</Button>
    </div>
    <div className="border border-line bg-paper"><div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">история</div>{ROWS.map(([d,p,s],i)=>(<div key={i} className="grid grid-cols-[120px_1fr_100px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0"><span className="mono text-ink-4">{d}</span><span className="font-medium">{p}</span><span className="mono font-semibold">{s}</span></div>))}</div>
  </div></>);}
