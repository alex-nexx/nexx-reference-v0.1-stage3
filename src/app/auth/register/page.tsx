import Link from "next/link";
import { AuthField, AuthCta } from "@/components/chrome/AuthShell";
import { ResetOnboardingData } from "@/components/chrome/OnboardingContext";

// US-AUTH-01 · Регистрация пользователя
export default function Page() {
  return (
    <>
      {/* новая регистрация — стираем данные прошлого онбординга */}
      <ResetOnboardingData />
      <h1 className="text-[24px] font-medium tracking-[-0.02em]">Создать аккаунт</h1>
      <div className="mono mb-7 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">US-AUTH-01 · регистрация по e-mail</div>
      <div className="space-y-4 border border-line bg-paper p-6">
        <AuthField label="Рабочий e-mail" type="email" placeholder="you@company.lv" />
        <AuthField label="Пароль" type="password" placeholder="••••••••" hint="минимум 8 символов" />
        <AuthField label="Подтверждение пароля" type="password" placeholder="••••••••" />
        <AuthCta href="/auth/verify-email">Создать аккаунт →</AuthCta>
        <p className="mono border-l-2 border-line pl-3 text-[9px] uppercase leading-relaxed tracking-[0.04em] text-ink-5">после регистрации подтвердите e-mail — без этого нельзя создать или привязать компанию</p>
        <p className="mono text-center text-[10px] uppercase tracking-[0.04em] text-ink-4">или через Smart-ID / e-paraksts</p>
      </div>
      <p className="mt-4 text-center text-[12px] text-ink-4">Уже есть аккаунт? <Link href="/auth/login" className="text-edge hover:underline">Войти</Link></p>
    </>
  );
}
