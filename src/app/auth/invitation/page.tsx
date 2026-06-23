"use client";
import Link from "next/link";
import { useState } from "react";
import { AuthCta } from "@/components/chrome/AuthShell";

// US-MEM-01 · Приглашение пользователя в компанию (токен TTL 7 дней)
export default function Page() {
  const [s, setS] = useState<"invite" | "accepted" | "expired">("invite");
  return (
    <>
      <h1 className="text-[24px] font-medium tracking-[-0.02em]">Приглашение в команду</h1>
      <div className="mono mb-7 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">US-MEM-01 · приглашение действует 7 дней</div>

      {s === "invite" && (
        <div className="border border-line bg-paper p-6">
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <span className="mono flex h-10 w-10 items-center justify-center bg-ink text-[13px] font-semibold text-paper">GR</span>
            <div><div className="text-[14px] font-semibold">Gobi Restaurant</div><div className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">SIA · ресторан · Rīga</div></div>
          </div>
          <p className="mono mt-4 text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">вас пригласили присоединиться к компании в роли <span className="text-ink">Manager</span></p>
          <div className="mt-5 space-y-2">
            <button onClick={() => setS("accepted")} className="btn-fx w-full bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Принять приглашение →</button>
            <Link href="/auth/register" className="btn-fx flex w-full items-center justify-center border border-line px-4 py-2.5 text-[12.5px] font-medium hover:border-ink">Нет аккаунта — зарегистрироваться</Link>
            <button onClick={() => setS("expired")} className="mono w-full text-center text-[10px] uppercase tracking-[0.04em] text-ink-4 hover:text-ink">имитировать истёкшее приглашение</button>
          </div>
        </div>
      )}

      {s === "accepted" && (
        <div className="border border-pos bg-pos-soft p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-pos text-[22px] text-paper">✓</div>
          <div className="text-[15px] font-semibold">Вы в команде Gobi Restaurant</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">membership активен · роль Manager</p>
          <div className="mt-6"><AuthCta href="/app/pulse" tone="pos">В рабочее пространство →</AuthCta></div>
        </div>
      )}

      {s === "expired" && (
        <div className="border border-warn bg-warn-soft p-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-warn text-[22px] text-warn">!</div>
          <div className="text-[15px] font-semibold">Срок приглашения истёк</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">попросите администратора компании отправить приглашение повторно</p>
        </div>
      )}
    </>
  );
}
