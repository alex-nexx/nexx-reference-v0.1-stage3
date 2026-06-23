"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardShell } from "@/components/chrome/OnboardShell";
import { useSession } from "@/components/chrome/SessionContext";
import { useOnboarding } from "@/components/chrome/OnboardingContext";

// Согласие с правилами каталога зависит от ролей компаний (тип компании).
const ROLE_RULES: Record<string, string> = {
  "Покупатель": "Правила покупки товаров и услуг",
  "Поставщик": "Правила продажи товаров",
  "Провайдер услуг": "Правила продажи услуг",
  "Вендор приложений": "Правила размещения приложений в App Market",
};

export default function Page() {
  const router = useRouter();
  const { login } = useSession();
  const { companies, profile, suppliers, joinRequest, services, apps } = useOnboarding();
  const [agreed, setAgreed] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setAgreed((a) => ({ ...a, [id]: !a[id] }));
  const joining = !!joinRequest;

  // В режиме подключения роль назначит администратор — правила каталога примете позже.
  const roles = [...new Set(companies.flatMap((c) => c.roles))];
  const ruleConsents = joining ? [] : (roles.length ? roles : ["Покупатель"]).map((r) => ({ id: "rule:" + r, label: ROLE_RULES[r] ?? `Правила: ${r}` }));
  const requiredIds = [...ruleConsents.map((c) => c.id), "data"];
  const allRequired = requiredIds.every((id) => agreed[id]);

  // Все профили создаются НЕ подтверждёнными (sandbox). Сначала — главная с туром
  // по публичным каталогам (homeTourSeen=false), затем тур по дешборду (welcomeSeen=false).
  const finish = () => {
    if (!allRequired) return;
    if (joining) login({ status: "sandbox", joinPending: true, companyName: joinRequest!.name, role: null, homeTourSeen: false, welcomeSeen: false, checklist: {} });
    else login({ status: "sandbox", joinPending: false, companyName: companies[0]?.name ?? null, role: "Администратор", homeTourSeen: false, welcomeSeen: false, checklist: {} });
    router.push("/");
  };

  const SUM: [string, string][] = joining
    ? [
        ["Представитель", `${profile.firstName || "—"} ${profile.lastName || ""} · demo@nexx.business`],
        ["Подключение к компании", joinRequest!.name],
        ["Рег. номер", joinRequest!.regNumber || "—"],
        ["Администратор", joinRequest!.admin],
        ["Статус", "запрос будет отправлен · ожидание подтверждения"],
      ]
    : [
        ["Представитель", `${profile.firstName || "—"} ${profile.lastName || ""} · demo@nexx.business`],
        ["Компании", companies.length ? companies.map((c) => c.name).join(", ") : "—"],
        ["Склад", "Основной склад на компанию"],
        ...(suppliers.length ? ([["Поставщики", `${suppliers.length} · отправлено ${suppliers.filter((s) => s.sent).length}`]] as [string, string][]) : []),
        ...(services.length ? ([["Услуги", `${services.length} в каталоге`]] as [string, string][]) : []),
        ...(apps.length ? ([["Приложения", `${apps.length} · sandbox: ${apps.filter((a) => a.sandbox).length}`]] as [string, string][]) : []),
      ];

  const Check = ({ id, label, required }: { id: string; label: React.ReactNode; required?: boolean }) => (
    <label className="flex cursor-pointer items-start gap-2.5 border border-line bg-paper px-4 py-3 text-[12.5px] hover:border-ink">
      <input type="checkbox" checked={!!agreed[id]} onChange={() => toggle(id)} className="mt-0.5 h-4 w-4 flex-shrink-0 accent-ink" />
      <span>{label} {required ? <span className="text-neg">*</span> : <span className="mono text-[9px] uppercase tracking-[0.04em] text-ink-5">· опционально</span>}</span>
    </label>
  );

  return (
    <OnboardShell step="confirm">
      <h1 className="text-[22px] font-medium tracking-[-0.02em]">{joining ? "Запрос на подключение" : "Готово к запуску"}</h1>
      <div className="mono mb-6 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">{joining ? "проверьте данные и отправьте запрос администратору" : "проверьте данные и примите условия"}</div>

      <div className="border border-line bg-paper">{SUM.map(([k, v]) => (<div key={k} className="flex justify-between gap-3 border-b border-line px-4 py-3 text-[13px] last:border-b-0"><span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span><span className="truncate text-right font-medium">{v}</span></div>))}</div>
      {joining ? (
        <p className="mono mt-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">после подтверждения администратором вы получите доступ в назначенной роли · до этого профиль работает в режиме sandbox</p>
      ) : (
        <p className="mono mt-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">IBAN, e-agreements и настройка интеграций — для каждой компании после запуска · «Основной склад» создаётся автоматически · профиль стартует в режиме sandbox до верификации</p>
      )}

      {/* согласия */}
      <div className="mono mt-6 mb-2 text-[10px] uppercase tracking-[0.08em] text-ink-4">согласия {joining ? "" : "· по типу ваших компаний"}</div>
      <div className="space-y-2">
        {ruleConsents.map((c) => (
          <Check key={c.id} id={c.id} required label={<>Принимаю <span className="text-edge">«{c.label}»</span></>} />
        ))}
        <Check id="data" required label={<>Согласен на <span className="text-edge">обработку персональных данных</span></>} />
        <Check id="mkt" label="Согласен на маркетинговые рассылки и новости платформы" />
      </div>
      {joining && <p className="mono mt-2 text-[10px] uppercase tracking-[0.04em] text-ink-4">правила каталога примете после назначения роли администратором</p>}
      {!allRequired && <p className="mono mt-2 text-[10px] uppercase tracking-[0.04em] text-warn">отметьте обязательные согласия (*) для продолжения</p>}

      <button onClick={finish} disabled={!allRequired} className={`btn-fx mt-6 w-full px-4 py-2.5 text-center text-[12.5px] font-medium ${allRequired ? "bg-ink text-paper hover:bg-edge" : "cursor-not-allowed border border-line text-ink-5"}`}>{joining ? "Отправить запрос →" : "Создать workspace →"}</button>
    </OnboardShell>
  );
}
