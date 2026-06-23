"use client";
import { useState } from "react";
import Link from "next/link";
import { OnboardShell, Picker, useStepNav } from "@/components/chrome/OnboardShell";
import { useOnboarding } from "@/components/chrome/OnboardingContext";

// Шаг роли «Провайдер услуг» · список оказываемых услуг. Типовые услуги (пресеты,
// сгруппированы по типу) можно отметить, либо добавить свою. Каталог наполняется
// после онбординга — здесь основной набор.
const PRESETS = [
  { name: "IT-аудит инфраструктуры", cat: "IT" },
  { name: "Поддержка и обслуживание POS", cat: "IT" },
  { name: "Бухгалтерское сопровождение", cat: "Бухгалтерия" },
  { name: "Налоговый учёт и отчётность", cat: "Бухгалтерия" },
  { name: "SMM-сопровождение", cat: "Маркетинг" },
  { name: "Контент и фото меню", cat: "Маркетинг" },
  { name: "Редизайн меню и брендинг", cat: "Дизайн" },
  { name: "Клининг помещений", cat: "Клининг" },
  { name: "Юридическое сопровождение", cat: "Юр. услуги" },
  { name: "HACCP и санитарный контроль", cat: "Консалтинг" },
];
const CATS = ["IT", "Бухгалтерия", "Маркетинг", "Дизайн", "Клининг", "Юр. услуги", "Консалтинг", "Другое"];

export default function Page() {
  const { services, addService, removeService } = useOnboarding();
  const { next, confirmHref } = useStepNav("services");
  const [name, setName] = useState("");
  const [cat, setCat] = useState(CATS[0]);

  const has = (n: string) => services.some((s) => s.name === n);
  const toggle = (n: string, c: string) => (has(n) ? removeService(n) : addService({ name: n, cat: c }));
  const addCustom = () => { if (name.trim() && !has(name.trim())) { addService({ name: name.trim(), cat }); setName(""); } };
  const types = [...new Set(PRESETS.map((p) => p.cat))];

  return (
    <OnboardShell step="services">
      <h1 className="text-[22px] font-medium tracking-[-0.02em]">Услуги</h1>
      <div className="mono mb-5 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">шаг роли «провайдер услуг» · что вы оказываете · попадёт в каталог услуг</div>

      {/* добавленные услуги */}
      {services.length > 0 && (
        <div className="mb-4 border border-line bg-paper">
          <div className="mono border-b border-line bg-paper-2 px-4 py-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">в вашем каталоге · {services.length}</div>
          {services.map((s) => (
            <div key={s.name} className="flex items-center gap-3 border-b border-line px-4 py-2.5 last:border-b-0">
              <span className="mono flex h-8 w-8 flex-shrink-0 items-center justify-center bg-svc-soft text-[10px] font-semibold text-svc">{s.cat.slice(0, 2).toUpperCase()}</span>
              <div className="min-w-0 flex-1"><div className="truncate text-[12.5px] font-semibold">{s.name}</div><div className="mono text-[9px] uppercase tracking-[0.04em] text-ink-4">{s.cat}</div></div>
              <button onClick={() => removeService(s.name)} className="mono text-[12px] text-ink-4 hover:text-neg">✕</button>
            </div>
          ))}
        </div>
      )}

      {/* типовые услуги */}
      <div className="mono mb-2 text-[10px] uppercase tracking-[0.08em] text-ink-4">типовые услуги · отметьте свои</div>
      <div className="space-y-3">
        {types.map((type) => (
          <div key={type} className="border border-line bg-paper">
            <div className="mono border-b border-line bg-paper-2 px-4 py-2 text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{type}</div>
            {PRESETS.filter((p) => p.cat === type).map((p) => {
              const on = has(p.name);
              return (
                <button key={p.name} onClick={() => toggle(p.name, p.cat)} className="flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left last:border-b-0 hover:bg-paper-2">
                  <span className={`flex h-4 w-4 flex-shrink-0 items-center justify-center border text-[10px] ${on ? "border-ink bg-ink text-paper" : "border-ink-3"}`}>{on ? "✓" : ""}</span>
                  <span className="flex-1 text-[13px] font-semibold">{p.name}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* своя услуга */}
      <div className="mt-3 border border-line bg-paper-2 p-4">
        <div className="mono mb-2 text-[10px] uppercase tracking-[0.06em] text-ink-4">добавить свою услугу</div>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Название услуги" className="mb-3 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" />
        <Picker label="Тип" options={CATS} value={cat} onChange={setCat} />
        <button onClick={addCustom} disabled={!name.trim()} className={`btn-fx mt-3 w-full py-2.5 text-[12.5px] font-medium ${name.trim() ? "bg-pos text-paper hover:opacity-90" : "border border-line text-ink-5"}`}>+ Добавить услугу</button>
      </div>

      <div className="mt-6 flex gap-2">
        <Link href={confirmHref} className="btn-fx flex items-center justify-center border border-line px-4 py-2.5 text-[12.5px] font-medium text-ink-4 hover:border-ink hover:text-ink">Пропустить →</Link>
        <Link href={next?.href ?? confirmHref} className="btn-fx flex flex-1 items-center justify-center bg-ink px-4 py-2.5 text-[12.5px] font-medium text-paper hover:bg-edge">Продолжить → {next?.label.toLowerCase() ?? "готово"}{services.length ? ` (${services.length})` : ""}</Link>
      </div>
      <p className="mono mt-2 text-center text-[9px] uppercase tracking-[0.04em] text-ink-5">услуги необязательны на этом шаге · каталог можно дополнить после запуска</p>
    </OnboardShell>
  );
}
