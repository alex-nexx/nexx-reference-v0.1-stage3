"use client";
import { useState } from "react";
import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag } from "@/components/ui";

// US-REL-02 · Supplier — входящие запросы на подключение (relationship requests)
type Status = "pending" | "active" | "rejected";
type Req = { id: string; buyer: string; city: string; area: string; turnover: string; date: string; status: Status };
const SEED: Req[] = [
  { id: "REL-219", buyer: "Gobi Restaurant", city: "Rīga", area: "Мясо · рыба · бакалея", turnover: "€5,000+/мес", date: "сегодня · 09:14", status: "pending" },
  { id: "REL-218", buyer: "SIA Vegstop", city: "Rīga", area: "Овощи · фрукты", turnover: "€1,000–5,000/мес", date: "вчера · 16:40", status: "pending" },
  { id: "REL-217", buyer: "Sunset Beach Cafe", city: "Jūrmala", area: "Напитки · бакалея", turnover: "до €1,000/мес", date: "2 дня назад", status: "pending" },
  { id: "REL-211", buyer: "SIA Catering Pro", city: "Rīga", area: "Мясо · птица", turnover: "€5,000+/мес", date: "18 июн", status: "active" },
  { id: "REL-205", buyer: "SIA Coffee Lab", city: "Rīga", area: "Горячие напитки", turnover: "€1,000–5,000/мес", date: "12 июн", status: "rejected" },
];
const TAG: Record<Status, { tone: "warn" | "pos" | "neg"; label: string }> = {
  pending: { tone: "warn", label: "ожидает" }, active: { tone: "pos", label: "подключён" }, rejected: { tone: "neg", label: "отклонён" },
};

export default function Page() {
  const [reqs, setReqs] = useState(SEED);
  const [filter, setFilter] = useState<"pending" | "all">("pending");
  const [rejectFor, setRejectFor] = useState<string | null>(null);
  const set = (id: string, status: Status) => setReqs((r) => r.map((x) => (x.id === id ? { ...x, status } : x)));
  const pending = reqs.filter((r) => r.status === "pending").length;
  const list = filter === "pending" ? reqs.filter((r) => r.status === "pending") : reqs;

  return (
    <>
      <HintBar ctx="Sales · Запросы на подключение" url="app.nexx.business/sales/requests" right={`${pending} ожидают`} />
      <div className="px-6 py-6">
        <h1 className="text-[22px] font-medium tracking-[-0.02em]">Запросы на подключение</h1>
        <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">покупатели хотят заказывать у вас · подтвердите связь, чтобы открыть цены и приём заказов</div>

        <div className="mb-4 flex gap-1">
          {([["pending", `Ожидают · ${pending}`], ["all", "Все"]] as [typeof filter, string][]).map(([id, label]) => (
            <button key={id} onClick={() => setFilter(id)} className={`mono border px-3 py-1.5 text-[11px] uppercase tracking-[0.05em] ${filter === id ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>{label}</button>
          ))}
        </div>

        {list.length === 0 ? (
          <div className="mono border border-dashed border-line bg-paper-2 px-6 py-12 text-center text-[11px] uppercase tracking-[0.05em] text-ink-4">нет запросов в этом фильтре</div>
        ) : (
          <div className="border border-line bg-paper">
            {list.map((r) => {
              const t = TAG[r.status];
              return (
                <div key={r.id} className="flex items-center gap-4 border-b border-line px-4 py-3.5 last:border-b-0">
                  <span className="mono flex h-10 w-10 flex-shrink-0 items-center justify-center bg-edge-soft text-[12px] font-semibold text-edge">{r.buyer.replace(/^(SIA|AS)\s+/i, "").slice(0, 2).toUpperCase()}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2"><span className="text-[13px] font-semibold">{r.buyer}</span><span className="mono text-[9px] uppercase tracking-[0.05em] text-ink-4">{r.id}</span></div>
                    <div className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">{r.city} · {r.area} · {r.turnover} · {r.date}</div>
                  </div>
                  {r.status === "pending" ? (
                    <div className="flex flex-shrink-0 items-center gap-2">
                      <button onClick={() => setRejectFor(r.id)} className="btn-fx border border-line px-3 py-1.5 text-[12px] font-medium hover:border-ink">Отклонить</button>
                      <button onClick={() => set(r.id, "active")} className="btn-fx bg-pos px-3 py-1.5 text-[12px] font-semibold text-paper hover:opacity-90">Подтвердить</button>
                    </div>
                  ) : (
                    <StatusTag tone={t.tone}>{t.label}</StatusTag>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {rejectFor && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/40 p-4" onClick={() => setRejectFor(null)}>
          <div className="w-[440px] border border-line bg-paper p-6" onClick={(e) => e.stopPropagation()}>
            <div className="text-[15px] font-semibold">Отклонить запрос</div>
            <label className="mono mt-4 block text-[10px] uppercase tracking-[0.06em] text-ink-4">Причина · опционально (видна покупателю)</label>
            <textarea rows={3} className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" placeholder="например: не работаем с этим регионом" />
            <div className="mt-4 flex gap-2">
              <button onClick={() => setRejectFor(null)} className="btn-fx flex-1 border border-line py-2.5 text-[12.5px] font-medium hover:border-ink">Отмена</button>
              <button onClick={() => { set(rejectFor, "rejected"); setRejectFor(null); }} className="btn-fx flex-1 bg-neg py-2.5 text-[12.5px] font-semibold text-paper hover:opacity-90">Отклонить запрос</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
