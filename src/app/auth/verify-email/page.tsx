"use client";
import { useState } from "react";
import { AuthCta } from "@/components/chrome/AuthShell";

// US-AUTH-02 · Подтверждение email (токен TTL 24ч)
export default function Page() {
  const [s, setS] = useState<"pending" | "verified" | "expired">("pending");
  return (
    <>
      <h1 className="text-[24px] font-medium tracking-[-0.02em]">Подтверждение e-mail</h1>
      <div className="mono mb-7 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">US-AUTH-02 · ссылка действует 24 часа</div>

      {s === "pending" && (
        <div className="border border-line bg-paper p-6 text-center">
          <div className="mono mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-line text-[20px] text-ink-4">✉</div>
          <div className="text-[15px] font-semibold">Письмо отправлено</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">проверьте ящик <span className="text-ink">you@company.lv</span> и перейдите по ссылке</p>
          <div className="mt-6 space-y-2">
            <button onClick={() => setS("verified")} className="btn-fx flex w-full items-center justify-center gap-2 bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Открыть ссылку из письма → (демо)</button>
            <button onClick={() => setS("expired")} className="btn-fx w-full border border-line px-4 py-2 text-[12px] font-medium hover:border-ink">Имитировать истёкшую ссылку</button>
          </div>
          <p className="mono mt-4 text-[10px] uppercase tracking-[0.04em] text-ink-4">не пришло? <button className="text-edge hover:underline">отправить повторно</button></p>
        </div>
      )}

      {s === "verified" && (
        <div className="border border-pos bg-pos-soft p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-pos text-[22px] text-paper">✓</div>
          <div className="text-[15px] font-semibold">E-mail подтверждён</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">теперь можно создать компанию и начать онбординг</p>
          <div className="mt-6"><AuthCta href="/onboarding/profile" tone="pos">Продолжить онбординг →</AuthCta></div>
        </div>
      )}

      {s === "expired" && (
        <div className="border border-warn bg-warn-soft p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-warn text-[22px] text-warn">!</div>
          <div className="text-[15px] font-semibold">Срок ссылки истёк</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">запросите новое письмо с подтверждением</p>
          <button onClick={() => setS("pending")} className="btn-fx mt-6 w-full bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Отправить новое письмо</button>
        </div>
      )}
    </>
  );
}
