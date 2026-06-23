"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "./SessionContext";

// Баннер статуса профиля на дешборде. Все профили стартуют в sandbox.
// joinPending — ждём подтверждения администратора компании; демо-кнопка имитирует
// подтверждение и выдачу роли. sandbox без join — компания не верифицирована.
export function SandboxBanner() {
  const { account, approveJoin } = useSession();

  if (account.joinPending) {
    return (
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-2 border-warn bg-warn-soft px-4 py-3">
        <div>
          <div className="text-[13px] font-semibold">Компания «{account.companyName}» ожидает подтверждения администратора</div>
          <div className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">доступ ограничен (sandbox) · после подтверждения получите назначенную роль</div>
        </div>
        <button onClick={() => approveJoin("Менеджер закупок")} className="btn-fx mono border border-ink bg-ink px-3 py-2 text-[10px] uppercase tracking-[0.05em] text-paper hover:bg-edge hover:border-edge">⟳ Симулировать подтверждение →</button>
      </div>
    );
  }
  if (account.status === "sandbox") {
    return (
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-2 border-warn bg-warn-soft px-4 py-3">
        <div>
          <div className="text-[13px] font-semibold">Аккаунт в режиме sandbox — компания не подтверждена</div>
          <div className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">завершите настройку и верификацию (Smart-ID / e-paraksts), чтобы снять ограничения</div>
        </div>
        <button onClick={() => approveJoin()} className="btn-fx mono border border-ink bg-ink px-3 py-2 text-[10px] uppercase tracking-[0.05em] text-paper hover:bg-edge hover:border-edge">⟳ Симулировать верификацию →</button>
      </div>
    );
  }
  if (account.role) {
    return (
      <div className="mb-5 border-2 border-pos bg-pos-soft px-4 py-3">
        <div className="text-[13px] font-semibold">Доступ подтверждён · роль: {account.role}</div>
        <div className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">аккаунт активен · все функции доступны в рамках роли</div>
      </div>
    );
  }
  return null;
}

const ITEMS = [
  { id: "verify", label: "Верификация компании", hint: "Smart-ID / e-paraksts", href: "/app/settings" },
  { id: "bank", label: "Настроить банк и IBAN", hint: "платежи и сверки", href: "/app/finance" },
  { id: "users", label: "Пригласить пользователей", hint: "роли и доступы", href: "/app/people" },
  { id: "integrations", label: "Подключить интеграции", hint: "ERP / POS / учёт", href: "/app/settings" },
  { id: "suppliers", label: "Добавить поставщиков", hint: "каталог / Excel", href: "/app/procurement/suppliers" },
];

// Чек-лист завершения онбординга — правая колонка дешборда.
export function OnboardingChecklist() {
  const { account, toggleChecklist } = useSession();
  const done = ITEMS.filter((i) => account.checklist[i.id]).length;
  const pct = Math.round((done / ITEMS.length) * 100);
  return (
    <div className="border border-line bg-paper">
      <div className="border-b border-line px-4 py-3">
        <div className="mono mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.1em] text-ink-4"><span>завершение настройки</span><span className="text-ink-3">{done}/{ITEMS.length}</span></div>
        <div className="h-1.5 w-full bg-paper-2"><div className="h-full bg-pos" style={{ width: `${pct}%` }} /></div>
      </div>
      {ITEMS.map((it) => {
        const on = !!account.checklist[it.id];
        return (
          <div key={it.id} className="flex items-center gap-3 border-b border-line px-4 py-2.5 last:border-b-0">
            <button onClick={() => toggleChecklist(it.id)} className={`flex h-4 w-4 flex-shrink-0 items-center justify-center border text-[10px] ${on ? "border-pos bg-pos text-paper" : "border-ink-3 hover:border-ink"}`}>{on ? "✓" : ""}</button>
            <div className="min-w-0 flex-1">
              <div className={`text-[12.5px] font-medium leading-tight ${on ? "text-ink-4 line-through" : ""}`}>{it.label}</div>
              <div className="mono text-[9px] uppercase tracking-[0.04em] text-ink-5">{it.hint}</div>
            </div>
            <Link href={it.href} className="mono text-[11px] text-edge hover:text-ink">→</Link>
          </div>
        );
      })}
    </div>
  );
}

// Тур по публичным каталогам — показывается ПЕРВЫМ на главной после регистрации.
const HOME_SLIDES = [
  { t: "Добро пожаловать на NEXX.business", d: "Это публичная площадка B2B HoReCa. Здесь — каталоги, поставщики и приложения. Покажем, как ориентироваться." },
  { t: "Каталог товаров и услуг", d: "Ищите товары и услуги через строку поиска вверху каталога. Бейджи «Популярное / Новые / Поставщики» фильтруют выдачу, табы — категории." },
  { t: "База компаний и поставщики", d: "Находите поставщиков и провайдеров услуг, смотрите рейтинги и подключайтесь. Карточка компании раскрывается после подключения." },
  { t: "App Market", d: "Приложения и AI поверх ваших данных — RestoAudit, CalcBuilder и другие. Устанавливаются в ваш дешборд." },
  { t: "Ваш дешборд", d: "Личное рабочее пространство — пульс бизнеса, закупки, продажи, финансы. Перейдём туда — там продолжим знакомство." },
];

// Тур по дешборду — при первом входе в app.
const SLIDES = [
  { t: "Добро пожаловать в NEXX.business", d: "Единое рабочее пространство: закупки, продажи, финансы, команда и приложения — поверх ваших данных." },
  { t: "Пульс бизнеса", d: "Главный экран — ключевые метрики, карта связей компании и то, что требует внимания прямо сейчас." },
  { t: "Каталоги и поставщики", d: "Находите товары и услуги, подключайте поставщиков, отправляйте заказы и собирайте документы в одном месте." },
  { t: "Чек-лист настройки", d: "Справа на дешборде — шаги для завершения онбординга: верификация, банк, пользователи, интеграции, поставщики." },
];

// Тур по публичным каталогам на главной (account.homeTourSeen=false). Финал ведёт в дешборд.
export function HomeTour() {
  const { account, ready, seenHomeTour } = useSession();
  const router = useRouter();
  const [i, setI] = useState(0);
  if (!ready || account.homeTourSeen) return null;
  const last = i === HOME_SLIDES.length - 1;
  const s = HOME_SLIDES[i];
  const goDashboard = () => { seenHomeTour(); router.push("/app/pulse"); };
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 p-6">
      <div className="w-full max-w-[480px] border border-line bg-paper shadow-[0_24px_64px_rgba(10,10,12,0.28)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <span className="mono text-[10px] uppercase tracking-[0.1em] text-ink-4">каталоги · {i + 1}/{HOME_SLIDES.length}</span>
          <button onClick={seenHomeTour} className="mono text-[11px] uppercase tracking-[0.05em] text-ink-4 hover:text-ink">пропустить ✕</button>
        </div>
        <div className="px-6 py-8">
          <div className="mb-4 inline-flex h-9 items-center bg-ink px-3 text-paper"><span className="mono text-[11px] uppercase tracking-[0.08em]">NEXX</span></div>
          <h2 className="text-[20px] font-medium tracking-[-0.02em]">{s.t}</h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-ink-3">{s.d}</p>
        </div>
        <div className="flex items-center justify-between border-t border-line px-5 py-3">
          <div className="flex gap-1.5">
            {HOME_SLIDES.map((_, j) => <span key={j} className={`h-1.5 w-1.5 ${j === i ? "bg-ink" : "bg-line"}`} />)}
          </div>
          <div className="flex gap-2">
            {i > 0 && <button onClick={() => setI((x) => x - 1)} className="btn-fx border border-line px-4 py-2 text-[12px] font-medium hover:border-ink">Назад</button>}
            <button onClick={seenHomeTour} className="btn-fx border border-line px-4 py-2 text-[12px] font-medium hover:border-ink">Остаться в каталогах</button>
            {last ? (
              <button onClick={goDashboard} className="btn-fx bg-pos px-4 py-2 text-[12px] font-semibold text-paper hover:opacity-90">Перейти в дешборд →</button>
            ) : (
              <button onClick={() => setI((x) => x + 1)} className="btn-fx bg-ink px-4 py-2 text-[12px] font-medium text-paper hover:bg-edge">Далее →</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Welcome-tour при первом входе (account.welcomeSeen=false). Закрытие/завершение — seenWelcome().
export function WelcomeTour() {
  const { account, ready, seenWelcome } = useSession();
  const [i, setI] = useState(0);
  if (!ready || account.welcomeSeen) return null;
  const last = i === SLIDES.length - 1;
  const s = SLIDES[i];
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 p-6">
      <div className="w-full max-w-[480px] border border-line bg-paper shadow-[0_24px_64px_rgba(10,10,12,0.28)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <span className="mono text-[10px] uppercase tracking-[0.1em] text-ink-4">знакомство · {i + 1}/{SLIDES.length}</span>
          <button onClick={seenWelcome} className="mono text-[11px] uppercase tracking-[0.05em] text-ink-4 hover:text-ink">пропустить ✕</button>
        </div>
        <div className="px-6 py-8">
          <div className="mb-4 inline-flex h-9 items-center bg-ink px-3 text-paper"><span className="mono text-[11px] uppercase tracking-[0.08em]">NEXX</span></div>
          <h2 className="text-[20px] font-medium tracking-[-0.02em]">{s.t}</h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-ink-3">{s.d}</p>
        </div>
        <div className="flex items-center justify-between border-t border-line px-5 py-3">
          <div className="flex gap-1.5">
            {SLIDES.map((_, j) => <span key={j} className={`h-1.5 w-1.5 ${j === i ? "bg-ink" : "bg-line"}`} />)}
          </div>
          <div className="flex gap-2">
            {i > 0 && <button onClick={() => setI((x) => x - 1)} className="btn-fx border border-line px-4 py-2 text-[12px] font-medium hover:border-ink">Назад</button>}
            {last ? (
              <button onClick={seenWelcome} className="btn-fx bg-pos px-4 py-2 text-[12px] font-semibold text-paper hover:opacity-90">Начать работу →</button>
            ) : (
              <button onClick={() => setI((x) => x + 1)} className="btn-fx bg-ink px-4 py-2 text-[12px] font-medium text-paper hover:bg-edge">Далее →</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
