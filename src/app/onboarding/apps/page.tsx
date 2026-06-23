"use client";
import { useState } from "react";
import Link from "next/link";
import { OnboardShell, Picker, useStepNav } from "@/components/chrome/OnboardShell";
import { useOnboarding } from "@/components/chrome/OnboardingContext";

// Шаг роли «Вендор приложений» · вендор добавляет свои приложения. Для каждого
// создаётся sandbox-окружение и выдаётся API-доступ (ключ) — публикация в App
// Market проходит ревью после онбординга.
const CATS = ["POS-надстройка", "Аналитика", "AI", "Интеграция", "Операции", "Другое"];

export default function Page() {
  const { apps, addApp, removeApp, createAppSandbox } = useOnboarding();
  const { next, confirmHref } = useStepNav("apps");
  const [name, setName] = useState("");
  const [cat, setCat] = useState(CATS[0]);

  const has = (n: string) => apps.some((a) => a.name === n);
  const add = () => { if (name.trim() && !has(name.trim())) { addApp({ name: name.trim(), cat }); setName(""); } };

  return (
    <OnboardShell step="apps">
      <h1 className="text-[22px] font-medium tracking-[-0.02em]">Приложения</h1>
      <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">шаг роли «вендор приложений» · добавьте приложения · sandbox + API-доступ</div>

      {/* добавленные приложения */}
      {apps.length > 0 && (
        <div className="mb-4 space-y-2">
          {apps.map((a) => (
            <div key={a.name} className="border border-ai bg-ai-soft p-4">
              <div className="flex items-center gap-3">
                <span className="mono flex h-9 w-9 flex-shrink-0 items-center justify-center bg-ai text-[12px] font-semibold text-paper">{a.name.slice(0, 2).toUpperCase()}</span>
                <div className="min-w-0 flex-1"><div className="truncate text-[13px] font-semibold">{a.name}</div><div className="mono text-[9px] uppercase tracking-[0.04em] text-ai">{a.cat}</div></div>
                <button onClick={() => removeApp(a.name)} className="mono text-[12px] text-ink-4 hover:text-neg">✕</button>
              </div>
              {a.sandbox && a.apiKey ? (
                <div className="mono mt-3 space-y-1.5 border-t border-ai/30 pt-3 text-[10px] uppercase tracking-[0.04em] text-ink-4">
                  <div className="flex items-center gap-2"><span className="text-pos">✓ sandbox создан</span><span className="text-ink-5">· api.nexx.business/sandbox/v1</span></div>
                  <div className="flex items-center gap-2 normal-case tracking-normal"><span className="text-ink-5">API key:</span><code className="border border-line bg-paper px-2 py-1 text-[11px] text-ink-3">{a.apiKey}</code></div>
                  <a href="#" className="inline-block text-edge hover:text-ink">→ Документация API</a>
                </div>
              ) : (
                <button onClick={() => createAppSandbox(a.name)} className="btn-fx mono mt-3 w-full border border-ink bg-ink py-2 text-[10px] uppercase tracking-[0.05em] text-paper hover:bg-edge hover:border-edge">⟳ Создать sandbox и получить API-доступ</button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* добавить приложение */}
      <div className="border border-line bg-paper-2 p-4">
        <div className="mono mb-2 text-[10px] uppercase tracking-[0.06em] text-ink-4">добавить приложение</div>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Название приложения" className="mb-3 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" />
        <Picker label="Категория" options={CATS} value={cat} onChange={setCat} />
        <button onClick={add} disabled={!name.trim()} className={`btn-fx mt-3 w-full py-2.5 text-[12.5px] font-medium ${name.trim() ? "bg-ai text-paper hover:opacity-90" : "border border-line text-ink-5"}`}>+ Добавить приложение</button>
      </div>
      <p className="mono mt-3 border-l-2 border-ai pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">sandbox — изолированное окружение для разработки и тестов · публикация в App Market проходит ревью после онбординга</p>

      <div className="mt-6 flex gap-2">
        <Link href={confirmHref} className="btn-fx flex items-center justify-center border border-line px-4 py-2.5 text-[12.5px] font-medium text-ink-4 hover:border-ink hover:text-ink">Пропустить →</Link>
        <Link href={next?.href ?? confirmHref} className="btn-fx flex flex-1 items-center justify-center bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Продолжить → {next?.label.toLowerCase() ?? "готово"}{apps.length ? ` (${apps.length})` : ""}</Link>
      </div>
      <p className="mono mt-2 text-center text-[9px] uppercase tracking-[0.04em] text-ink-5">приложения можно добавить и после запуска · в настройках вендора</p>
    </OnboardShell>
  );
}
