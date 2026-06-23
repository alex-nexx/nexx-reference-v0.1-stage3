"use client";
import { useState } from "react";
import { AuthField, AuthCta } from "@/components/chrome/AuthShell";

// US-AUTH-06 · Сброс пароля — установка нового (landing с токеном)
export default function Page() {
  const [s, setS] = useState<"form" | "done" | "expired">("form");
  return (
    <>
      <h1 className="text-[24px] font-medium tracking-[-0.02em]">Новый пароль</h1>
      <div className="mono mb-7 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">US-AUTH-06 · смена пароля по ссылке</div>

      {s === "form" && (
        <div className="space-y-4 border border-line bg-paper p-6">
          <AuthField label="Новый пароль" type="password" placeholder="••••••••" hint="минимум 8 символов" />
          <AuthField label="Подтверждение пароля" type="password" placeholder="••••••••" />
          <button onClick={() => setS("done")} className="btn-fx w-full bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Сохранить пароль</button>
          <p className="mono border-l-2 border-line pl-3 text-[9px] uppercase leading-relaxed tracking-[0.04em] text-ink-5">после смены пароля все активные сессии будут завершены</p>
          <button onClick={() => setS("expired")} className="mono w-full text-center text-[10px] uppercase tracking-[0.04em] text-ink-4 hover:text-ink">имитировать истёкшую ссылку</button>
        </div>
      )}

      {s === "done" && (
        <div className="border border-pos bg-pos-soft p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-pos text-[22px] text-paper">✓</div>
          <div className="text-[15px] font-semibold">Пароль изменён</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">войдите с новым паролем</p>
          <div className="mt-6"><AuthCta href="/auth/login" tone="pos">Войти →</AuthCta></div>
        </div>
      )}

      {s === "expired" && (
        <div className="border border-warn bg-warn-soft p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-warn text-[22px] text-warn">!</div>
          <div className="text-[15px] font-semibold">Ссылка истекла</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">запросите новую ссылку для сброса пароля</p>
          <div className="mt-6"><AuthCta href="/auth/password-reset">Запросить новую ссылку</AuthCta></div>
        </div>
      )}
    </>
  );
}
