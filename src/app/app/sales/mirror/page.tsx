import { HintBar } from "@/components/chrome/ScreenNav";
export default function Page(){return(<><HintBar ctx="Sales mirror · F" url="app.nexx.business/sales/mirror" right="зеркало заказа у поставщика"/>
  <div className="px-6 py-6">
    <h1 className="text-[22px] font-medium tracking-[-0.02em]">Sales mirror</h1>
    <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">тот же заказ глазами поставщика · network effect</div>
    <div className="grid grid-cols-2 gap-5">
      <div className="border border-line bg-paper p-5"><div className="mono mb-3 text-[10px] uppercase tracking-[0.1em] text-ink-4">у покупателя · Procurement</div><div className="text-[14px] font-semibold">ORD-0042 → SIA Reaton Food</div><div className="mono mt-2 text-[12px] text-ink-4">8 позиций · € 1,248.00 · ожидает</div></div>
      <div className="border border-edge bg-edge-soft p-5"><div className="mono mb-3 text-[10px] uppercase tracking-[0.1em] text-edge">у поставщика · Sales</div><div className="text-[14px] font-semibold">SO-0042 ← SIA Gobi Restaurant</div><div className="mono mt-2 text-[12px] text-ink-3">8 позиций · € 1,248.00 · требует подтверждения</div></div>
    </div>
    <p className="mt-5 max-w-[640px] text-[13px] leading-relaxed text-ink-3">Один заказ существует в двух доменах одновременно: как закупка у покупателя и как продажа у поставщика. Подтверждение, статусы и накладные синхронизируются автоматически.</p>
  </div></>);}
