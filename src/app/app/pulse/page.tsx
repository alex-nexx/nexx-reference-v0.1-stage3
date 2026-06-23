import { HintBar } from "@/components/chrome/ScreenNav";
import { SandboxBanner, OnboardingChecklist } from "@/components/chrome/DashboardOnboarding";

const METRICS = [["Оборот / мес", "€24,580", "↑ +12.4%"], ["Выручка / мес", "€41,200", "↑ +8.1%"], ["Маржа", "31.2%", "↑ +1.4pp"], ["Сотрудники", "12", "— stable"], ["Требует внимания", "5", "3 домена"]];
const ATTN: [string, string, "neg" | "warn" | "edge"][] = [
  ["Finance: PEPPOL не активирован, обязателен с 2026", "дедлайн · 5 дней", "neg"],
  ["Procurement: накладная ORD-0040 — несоответствие", "требует сверки", "neg"],
  ["Procurement: 3 заказа ожидают подтверждения", "2 дня", "warn"],
  ["Sales: прайс-лист не обновлялся 14 дней", "рекомендация", "warn"],
  ["People: 2 заявки на отпуск ждут решения", "сегодня", "edge"],
];
export default function Pulse() {
  return (
    <>
      <HintBar ctx="App · Пульс бизнеса" url="app.nexx.business" right="konstantin · gobi restaurant" />
      <div className="px-6 py-6">
        <h1 className="text-[24px] font-medium tracking-[-0.02em]">Пульс бизнеса</h1>
        <div className="mono mb-6 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">gobi restaurant · real-time · sync 22:18</div>
        <SandboxBanner />
        <div className="mb-6 grid grid-cols-5 gap-3">
          {METRICS.map(([l, v, d], i) => (
            <div key={i} className="border border-line bg-paper p-4">
              <div className="mono mb-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{l}</div>
              <div className="mono text-[22px] font-semibold">{v}</div>
              <div className="mono mt-1 text-[10px] text-ink-4">{d}</div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_360px] gap-4">
          <div className="border border-line bg-paper p-6">
            <div className="mono mb-4 text-[10px] uppercase tracking-[0.1em] text-ink-4">company.connections_map</div>
            <div className="flex flex-col items-center gap-6 py-8 text-center">
              <div className="border border-warn bg-warn-soft px-5 py-3"><div className="mono text-[9px] uppercase text-ink-4">01 · inbound</div><div className="font-semibold">Procurement</div><div className="mono text-[11px] text-ink-4">€24,580 · 3 сверки</div></div>
              <div className="bg-ink px-6 py-3 text-paper"><div className="mono text-[9px] uppercase text-ink-5">00 · nucleus</div><div className="font-semibold">Gobi · People</div></div>
              <div className="border border-neg bg-neg-soft px-5 py-3"><div className="mono text-[9px] uppercase text-ink-4">aggregates</div><div className="font-semibold">Finance &amp; Compliance</div><div className="mono text-[11px] text-neg">PEPPOL не активен · 5 дней</div></div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <OnboardingChecklist />
            <div className="border border-line bg-paper">
              <div className="mono border-b border-line px-4 py-3 text-[10px] uppercase tracking-[0.1em] text-ink-4">требует внимания · 5</div>
              {ATTN.map(([t, s, tone], i) => (
                <div key={i} className="border-b border-line px-4 py-3 last:border-b-0">
                  <div className="mb-1 flex items-start gap-2"><span className={`mt-1 h-2 w-2 flex-shrink-0 ${tone === "neg" ? "bg-neg" : tone === "warn" ? "bg-warn" : "bg-edge"}`} /><span className="text-[12.5px] font-medium leading-tight">{t}</span></div>
                  <div className="mono pl-4 text-[10px] uppercase tracking-[0.04em] text-ink-4">{s}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
