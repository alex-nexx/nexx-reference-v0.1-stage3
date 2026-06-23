import { AppBar } from "@/components/chrome/AppBar";
import { HintBar } from "@/components/chrome/ScreenNav";

const M = [["Накладных", "142", "↑ +18"], ["Оборот закупок", "€24,580", "↑ +12.4%"], ["Сэкономлено · AI", "€1,840", "7.5% оборота"], ["Потенц. экономия", "€2,420", "если принять"], ["AI Accuracy", "99.2%", "↑ +0.4pp"]];
const INS: [string, string, string][] = [
  ["SIA RODANS · рост цены на куриное филе", "€10.50 → €14.00/кг (+33%) за 14 дней · у REATON €11.20", "+€87/мес"],
  ["Маржа по морепродуктам падает", "лосось +18% за месяц · цена меню не изменилась · 62% → 53%", "−9pp"],
  ["Сезонная скидка у SIA PRIKE · спаржа", "€11/кг (норма €18) · окно 14 дней", "−€56/нед"],
];
export default function RADashboard() {
  return (
    <>
      <AppBar name="RestoAudit.ai" tagline="cloud aiaas · syrve + nexx" />
      <div className="px-6 py-6">
      <h1 className="text-[24px] font-medium tracking-[-0.02em]">Dashboard</h1>
      <div className="mono mb-6 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">sia gobi restaurant · 30 дней · auto-sync c nexx procurement</div>
      <div className="mb-6 border border-edge bg-edge-soft px-4 py-3">
        <span className="text-[13px]"><b className="text-edge">3 новые аномалии цен за 24 часа.</b> Критичная — рост цены на куриное филе у SIA RODANS +33%. При текущем объёме это +€87/мес.</span>
      </div>
      <div className="mb-6 grid grid-cols-5 gap-3">
        {M.map(([l, v, d], i) => (
          <div key={i} className="border border-line bg-paper p-4">
            <div className="mono mb-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{l}</div>
            <div className={`mono text-[22px] font-semibold ${i === 2 ? "text-ai" : i === 3 ? "text-pos" : ""}`}>{v}</div>
            <div className="mono mt-1 text-[10px] text-ink-4">{d}</div>
          </div>
        ))}
      </div>
      <div className="border border-line bg-paper">
        <div className="mono border-b border-line px-4 py-3 text-[10px] uppercase tracking-[0.1em] text-ink-4">свежие ai-инсайты · последние 24 часа</div>
        {INS.map(([t, s, v], i) => (
          <div key={i} className="flex items-start justify-between gap-4 border-b border-line px-4 py-3 last:border-b-0">
            <div className="flex items-start gap-2"><span className="mt-1 h-2 w-2 flex-shrink-0 bg-ai" /><div><div className="text-[13px] font-semibold">{t}</div><div className="mono mt-0.5 text-[11px] text-ink-4">{s}</div></div></div>
            <span className="mono whitespace-nowrap text-[13px] font-semibold text-neg">{v}</span>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
