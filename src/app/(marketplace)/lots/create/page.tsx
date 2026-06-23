import { Button } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
export default function Page(){return(<>
  <HintBar ctx="Создать лот · EX5" url="nexx.business/lots/create"/>
  <div className="mx-auto max-w-[640px] px-6 py-10">
    <h1 className="mb-6 text-[24px] font-medium tracking-[-0.02em]">Создать групповой лот</h1>
    <div className="space-y-4 border border-line p-6">
      {[["Товар","Свинина филейная"],["Поставщик","UAB Kaunas Mesa"],["Объём лота (кг)","1000"],["Цена за кг (€)","4.80"],["Срок (дней)","3"]].map(([l,v])=>(<div key={l}><label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">{l}</label><input defaultValue={v} className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none"/></div>))}
      <Button className="w-full justify-center">Опубликовать лот</Button>
    </div>
  </div></>);}
