"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthField } from "@/components/chrome/AuthShell";
import { useSession } from "@/components/chrome/SessionContext";

// US-AUTH-03 · Login. Форма предзаполнена демо-данными; «Войти» → вход в app.
export default function Page() {
  const router = useRouter();
  const { login } = useSession();
  const enter = () => { login(); router.push("/app/pulse"); };
  return (
    <>
      <h1 className="text-[24px] font-medium tracking-[-0.02em]">Вход в NEXX.business</h1>
      <div className="mono mb-7 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">US-AUTH-03 · вход по e-mail и паролю</div>
      <div className="space-y-4 border border-line bg-paper p-6">
        <AuthField label="Рабочий e-mail" type="email" defaultValue="demo@nexx.business" placeholder="you@company.lv" />
        <AuthField label="Пароль" type="password" defaultValue="demo1234" placeholder="••••••••" />
        <label className="flex items-center gap-2 text-[12px] text-ink-3"><input type="checkbox" defaultChecked className="h-3.5 w-3.5 accent-ink" /> запомнить меня</label>
        <button onClick={enter} className="btn-fx flex w-full items-center justify-center gap-2 bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Войти →</button>
        <p className="mono border-l-2 border-edge pl-3 text-[9px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">демо-вход · форма предзаполнена · «Войти» открывает рабочее пространство</p>
        <p className="mono text-center text-[10px] uppercase tracking-[0.04em] text-ink-4">или войти через Smart-ID / e-paraksts</p>
      </div>
      <div className="mt-4 flex items-center justify-between text-[12px] text-ink-4">
        <Link href="/auth/password-reset" className="text-edge hover:underline">Забыли пароль?</Link>
        <span>Нет аккаунта? <Link href="/auth/register" className="text-edge hover:underline">Регистрация</Link></span>
      </div>
    </>
  );
}
