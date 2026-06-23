import { HintBar } from "@/components/chrome/ScreenNav";
import { Button } from "@/components/ui";
const F=[["Название","SIA Gobi Restaurant"],["Рег. номер","LV 40103456789"],["НДС","LV40103456789"],["NACE","56.10 · рестораны"],["Адрес","Brīvības iela 152, Rīga"],["Роли","Buyer · Supplier"]];
export default function Page(){return(<><HintBar ctx="Настройки · Профиль · E1" url="app.nexx.business/settings/profile"/>
  <div className="px-6 py-6 max-w-[680px]"><h1 className="text-[22px] font-medium tracking-[-0.02em]">Профиль компании</h1><div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">реквизиты и роли</div>
    <div className="border border-line bg-paper">{F.map(([k,v])=>(<div key={k} className="flex justify-between border-b border-line px-4 py-3 text-[13px] last:border-b-0"><span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span><span className="font-medium">{v}</span></div>))}</div>
    <Button variant="outline" className="mt-4">Редактировать</Button>
  </div></>);}
