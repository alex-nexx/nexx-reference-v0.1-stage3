"use client";
import Link from "next/link";
import { useState } from "react";
import { AuthField } from "@/components/chrome/AuthShell";

// US-AUTH-06 · Сброс пароля — запрос ссылки (токен TTL 1ч)
export default function Page() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <h1 className="text-[24px] font-medium tracking-[-0.02em]">Сброс пароля</h1>
      <div className="mono mb-7 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">US-AUTH-06 · ссылка действует 1 час</div>

      {!sent ? (
        <div className="space-y-4 border border-line bg-paper p-6">
          <AuthField label="Рабочий e-mail" type="email" placeholder="you@company.lv" />
          <button onClick={() => setSent(true)} className="btn-fx w-full bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Отправить ссылку для сброса</button>
        </div>
      ) : (
        <div className="border border-line bg-paper p-6 text-center">
          <div className="mono mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-line text-[20px] text-ink-4">✉</div>
          <div className="text-[15px] font-semibold">Письмо отправлено</div>
          <p className="mono mx-auto mt-2 max-w-[300px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">если такой e-mail зарегистрирован — придёт ссылка для смены пароля</p>
          <Link href="/auth/password-reset/set" className="btn-fx mt-6 flex w-full items-center justify-center bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Перейти к смене пароля → (демо)</Link>
        </div>
      )}
      <p className="mt-4 text-center text-[12px] text-ink-4"><Link href="/auth/login" className="text-edge hover:underline">← назад ко входу</Link></p>
    </>
  );
}
