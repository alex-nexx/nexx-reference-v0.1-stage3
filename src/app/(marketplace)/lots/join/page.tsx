import { Button } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
export default function Page(){return(<>
  <HintBar ctx="Присоединиться к лоту · EX3" url="nexx.business/lots/pork-1t/join"/>
  <div className="mx-auto max-w-[560px] px-6 py-10">
    <h1 className="mb-1 text-[24px] font-medium tracking-[-0.02em]">Присоединиться к лоту</h1>
    <div className="mono mb-6 text-[11px] uppercase tracking-[0.05em] text-ink-4">Свинина филейная · 1 тонна · €4.80/кг</div>
    <div className="border border-line p-6">
      <label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">ваша партия (кг)</label>
      <div className="mt-2 flex items-center border border-line"><button className="px-4 py-3">−</button><span className="mono flex-1 text-center text-[16px]">60</span><button className="px-4 py-3">+</button></div>
      <div className="mono mt-4 flex justify-between border-t border-line pt-4 text-[13px]"><span className="text-ink-4">К оплате (60 кг × €4.80)</span><span className="text-[18px] font-semibold">€ 288.00</span></div>
      <Button className="mt-4 w-full justify-center">Подтвердить участие</Button>
      <p className="mono mt-3 text-center text-[10px] uppercase tracking-[0.04em] text-ink-4">оплата при закрытии лота</p>
    </div>
  </div></>);}
