"use client";
import Link from "next/link";
import { OnboardShell, Field } from "@/components/chrome/OnboardShell";
import { useOnboarding } from "@/components/chrome/OnboardingContext";

// Шаг 1 · профиль представителя. E-mail подтверждён по ссылке — заблокирован.
// Данные сохраняются в контексте онбординга (переживают переход между шагами).
export default function Page() {
  const { profile, setProfile } = useOnboarding();
  const inp = "mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink";
  const lbl = "mono text-[10px] uppercase tracking-[0.06em] text-ink-4";
  const done = !!(profile.firstName.trim() && profile.lastName.trim());
  return (
    <OnboardShell step="profile">
      <h1 className="text-[22px] font-medium tracking-[-0.02em]">Ваш профиль</h1>
      <div className="mono mb-6 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">шаг 1 · данные представителя · потом — компании</div>
      <div className="space-y-4 border border-line bg-paper p-6">
        <Field label="E-mail" value="demo@nexx.business" locked hint="подтверждён по ссылке из письма" />
        <div className="grid grid-cols-2 gap-3">
          <div><label className={lbl}>Имя *</label><input value={profile.firstName} onChange={(e) => setProfile({ firstName: e.target.value })} placeholder="Имя" className={inp} /></div>
          <div><label className={lbl}>Фамилия *</label><input value={profile.lastName} onChange={(e) => setProfile({ lastName: e.target.value })} placeholder="Фамилия" className={inp} /></div>
        </div>
        <div><label className={lbl}>Телефон</label><input value={profile.phone} onChange={(e) => setProfile({ phone: e.target.value })} placeholder="+371 …" className={inp} /><p className="mono mt-1 text-[9px] uppercase tracking-[0.04em] text-ink-5">необязательно</p></div>
        {done ? (
          <Link href="/onboarding/companies" className="btn-fx flex w-full items-center justify-center bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Продолжить → компании</Link>
        ) : (
          <div className="btn-fx flex w-full cursor-not-allowed items-center justify-center border border-line px-4 py-2.5 text-[12.5px] font-medium text-ink-5">Заполните имя и фамилию</div>
        )}
      </div>
    </OnboardShell>
  );
}
