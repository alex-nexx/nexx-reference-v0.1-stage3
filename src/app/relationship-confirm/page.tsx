"use client";
import { useState } from "react";
import { AuthCta } from "@/components/chrome/AuthShell";

// US-REL-04 · Подтверждение relationship через email link (токен TTL 7 дней)
// US-REL-05 · Отклонение запроса (опц. причина)
export default function Page() {
  const [s, setS] = useState<"confirm" | "reject" | "confirmed" | "rejected" | "expired">("confirm");
  return (
    <>
      <h1 className="text-[24px] font-medium tracking-[-0.02em]">Запрос на подключение</h1>
      <div className="mono mb-7 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">US-REL-04 · ссылка действует 7 дней</div>

      {s === "confirm" && (
        <div className="border border-line bg-paper p-6">
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <span className="mono flex h-10 w-10 items-center justify-center bg-edge text-[13px] font-semibold text-paper">GR</span>
            <div><div className="text-[14px] font-semibold">Gobi Restaurant</div><div className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">покупатель · SIA · Rīga</div></div>
          </div>
          <p className="mono mt-4 text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">покупатель запрашивает подключение к вашему каталогу. после подтверждения он увидит цены и сможет оформлять заказы</p>
          <div className="mt-5 space-y-2">
            <button onClick={() => setS("confirmed")} className="btn-fx w-full bg-pos px-4 py-2.5 text-[12.5px] font-semibold text-paper hover:opacity-90">Подтвердить подключение</button>
            <button onClick={() => setS("reject")} className="btn-fx w-full border border-line px-4 py-2.5 text-[12.5px] font-medium hover:border-ink">Отклонить</button>
            <button onClick={() => setS("expired")} className="mono w-full text-center text-[10px] uppercase tracking-[0.04em] text-ink-4 hover:text-ink">имитировать истёкшую ссылку</button>
          </div>
        </div>
      )}

      {s === "reject" && (
        <div className="border border-line bg-paper p-6">
          <div className="text-[14px] font-semibold">Отклонить запрос</div>
          <label className="mono mt-4 block text-[10px] uppercase tracking-[0.06em] text-ink-4">Причина отклонения · опционально</label>
          <textarea rows={3} placeholder="видно покупателю" className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" />
          <div className="mt-4 flex gap-2">
            <button onClick={() => setS("confirm")} className="btn-fx flex-1 border border-line py-2.5 text-[12.5px] font-medium hover:border-ink">Назад</button>
            <button onClick={() => setS("rejected")} className="btn-fx flex-1 bg-neg py-2.5 text-[12.5px] font-semibold text-paper hover:opacity-90">Отклонить запрос</button>
          </div>
        </div>
      )}

      {s === "confirmed" && (
        <div className="border border-pos bg-pos-soft p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-pos text-[22px] text-paper">✓</div>
          <div className="text-[15px] font-semibold">Подключение активно</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">Gobi Restaurant теперь может оформлять заказы из вашего каталога</p>
          <div className="mt-6"><AuthCta href="/app/sales" tone="pos">К моим покупателям →</AuthCta></div>
        </div>
      )}

      {s === "rejected" && (
        <div className="border border-line bg-paper p-6 text-center">
          <div className="mono mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-line text-[22px] text-ink-4">✕</div>
          <div className="text-[15px] font-semibold">Запрос отклонён</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">покупатель получит уведомление с причиной, если она указана</p>
        </div>
      )}

      {s === "expired" && (
        <div className="border border-warn bg-warn-soft p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-warn text-[22px] text-warn">!</div>
          <div className="text-[15px] font-semibold">Срок действия истёк</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">подтвердите запрос вручную в системе — раздел «Запросы на подключение»</p>
          <div className="mt-6"><AuthCta href="/app/sales">Открыть в системе →</AuthCta></div>
        </div>
      )}
    </>
  );
}
