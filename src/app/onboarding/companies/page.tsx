"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { OnboardShell, Picker, useStepNav } from "@/components/chrome/OnboardShell";
import { StatusTag } from "@/components/ui";
import { useOnboarding, type OnbCompany } from "@/components/chrome/OnboardingContext";

// Шаг 2 · компании (можно несколько). Общая кнопка «Найти автоматически» (разные
// публичные реестры) + ручной ввод. Все роли активны (общая форма регистрации).
// Если компания уже зарегистрирована на площадке — вместо создания предлагается
// отправить запрос на подключение её администратору (joinRequest).
// Stage 3: разработчикам передаём только Покупатель + Поставщик. Роли «Провайдер
// услуг» и «Вендор приложений» (и шаги Услуги/Приложения) временно скрыты —
// поставь STAGE3_ONLY_BUYER_SUPPLIER = false, чтобы вернуть их.
const STAGE3_ONLY_BUYER_SUPPLIER = true;
const ALL_ROLES = [
  { id: "buyer", label: "Покупатель" },
  { id: "supplier", label: "Поставщик" },
  { id: "service", label: "Провайдер услуг" },
  { id: "vendor", label: "Вендор приложений" },
];
const ROLES = STAGE3_ONLY_BUYER_SUPPLIER ? ALL_ROLES.filter((r) => r.id === "buyer" || r.id === "supplier") : ALL_ROLES;
const COUNTRIES = ["Латвия (LV)", "Литва (LT)", "Эстония (EE)"];
// Демо: компания, уже зарегистрированная на NEXX (триггер — рег. № на «4000…»).
const REGISTERED = { name: "SIA Baltic Foods Group", address: "Katlakalna iela 11, Rīga", admin: "a***@balticfoods.lv" };

export default function Page() {
  const router = useRouter();
  const { companies, addCompany, updateCompany, removeCompany, setJoinRequest } = useOnboarding();
  const { next } = useStepNav("companies");
  const [roles, setRoles] = useState<Record<string, boolean>>({});
  const [reg, setReg] = useState("");
  const [vat, setVat] = useState("");
  const [name, setName] = useState("");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [address, setAddress] = useState("");
  const [createUnits, setCreateUnits] = useState(false);
  const [units, setUnits] = useState<{ name: string; address: string }[]>([]);
  const [mode, setMode] = useState<"idle" | "found" | "manual" | "registered">("idle");

  const toggleUnits = (on: boolean) => {
    setCreateUnits(on);
    if (on && units.length === 0) setUnits([{ name: "Основной склад", address }]);
  };
  const setUnit = (i: number, k: "name" | "address", v: string) => setUnits((u) => u.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const [editId, setEditId] = useState<number | null>(null);

  const lookup = () => {
    const d = reg.replace(/\D/g, "");
    // Автопоиск сработал → VAT заполняется автоматически.
    if (d.startsWith("4000")) { setName(REGISTERED.name); setAddress(REGISTERED.address); setVat("LV" + d); setMode("registered"); }
    else if (d.startsWith("4010")) { setName("SIA Gobi Restaurant"); setAddress("Brīvības iela 152, Rīga"); setVat("LV" + d); setMode("found"); }
    else setMode("manual");
  };
  const sendJoin = () => { setJoinRequest({ name: REGISTERED.name, regNumber: reg.trim(), admin: REGISTERED.admin }); router.push("/onboarding/confirm"); };
  const selRoles = ROLES.filter((r) => roles[r.id]).map((r) => r.label);
  // Идентификатор обязателен, но достаточно одного из полей: рег.№ (автопоиск) ИЛИ VAT.
  const ident = reg.trim() || vat.trim();
  const canAdd = selRoles.length > 0 && !!ident && !!name.trim() && !!address.trim() && (mode === "found" || mode === "manual");
  const reset = () => { setReg(""); setVat(""); setName(""); setAddress(""); setCreateUnits(false); setUnits([]); setMode("idle"); setRoles({}); setCountry(COUNTRIES[0]); setEditId(null); };
  const save = () => {
    if (!canAdd) return;
    // Рег.№ и VAT синхронизируем: если одно пусто — подставляем другое (для сохранённых совпадают).
    const regNumber = reg.trim() || vat.trim();
    const vatNumber = vat.trim() || reg.trim();
    const payload = { name: name.trim(), roles: selRoles, country, address, createUnits, units: createUnits ? units.filter((u) => u.name.trim()) : [], regNumber, vat: vatNumber };
    if (editId != null) updateCompany(editId, payload);
    else addCompany(payload);
    reset();
  };
  const startEdit = (c: OnbCompany) => {
    setEditId(c.id); setName(c.name); setCountry(c.country); setAddress(c.address); setCreateUnits(c.createUnits); setUnits(c.units ?? []); setMode("found");
    setReg(c.regNumber ?? ""); setVat(c.vat ?? "");
    setRoles(Object.fromEntries(ROLES.map((r) => [r.id, c.roles.includes(r.label)])));
    if (typeof window !== "undefined") window.scrollTo({ top: 9999, behavior: "smooth" });
  };

  const lbl = "mono text-[10px] uppercase tracking-[0.06em] text-ink-4";
  const inp = "mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink";

  return (
    <OnboardShell step="companies">
      <h1 className="text-[22px] font-medium tracking-[-0.02em]">Компании</h1>
      <div className="mono mb-6 mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">шаг 2 · добавьте одну или несколько компаний</div>

      {companies.length > 0 && (
        <div className="mb-4 space-y-2">
          {companies.map((c) => (
            <div key={c.id} onClick={() => startEdit(c)} className={`flex cursor-pointer items-center gap-3 border bg-paper px-4 py-3 hover:border-ink ${editId === c.id ? "border-ink" : "border-line"}`} title="редактировать">
              <span className="mono flex h-9 w-9 flex-shrink-0 items-center justify-center bg-ink text-[11px] font-semibold text-paper">{c.name.replace(/^(SIA|AS)\s+/i, "").slice(0, 2).toUpperCase()}</span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold">{c.name}</div>
                <div className="mono mt-0.5 text-[9px] uppercase tracking-[0.04em] text-ink-4">{c.roles.join(" · ")} · {c.country} · нажмите, чтобы изменить</div>
              </div>
              <StatusTag tone="warn">требует верификации</StatusTag>
              <button onClick={(e) => { e.stopPropagation(); if (editId === c.id) reset(); removeCompany(c.id); }} className="mono text-[12px] text-ink-4 hover:text-neg">✕</button>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-4 border border-line bg-paper p-6">
        <div className={lbl}>{editId != null ? "редактирование компании" : companies.length ? "ещё компания" : "новая компания"} · роли (Multi-type) · выберите сами</div>
        <div className="flex flex-wrap gap-1.5">
          {ROLES.map((r) => {
            const on = !!roles[r.id];
            return (
              <button key={r.id} onClick={() => setRoles((s) => ({ ...s, [r.id]: !s[r.id] }))} className={`mono flex items-center gap-1.5 border px-2.5 py-1.5 text-[11px] ${on ? "border-ink bg-ink text-paper" : "border-line text-ink-4 hover:border-ink"}`}>
                {on ? "✓ " : ""}{r.label}
              </button>
            );
          })}
        </div>
        {selRoles.length === 0 && <p className="mono text-[9px] uppercase tracking-[0.04em] text-warn">выберите хотя бы одну роль компании</p>}

        <div>
          <label className={lbl}>Рег. / VAT номер</label>
          <div className="mt-1.5 flex gap-2">
            <input value={reg} onChange={(e) => setReg(e.target.value)} placeholder="напр. 40103456789" className="flex-1 border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" />
            <button onClick={lookup} disabled={!reg.trim()} className={`btn-fx px-4 py-2.5 text-[12.5px] font-medium ${reg.trim() ? "bg-ink text-paper hover:bg-edge" : "border border-line text-ink-5"}`}>Найти автоматически</button>
          </div>
          <p className="mono mt-2 text-[10px] uppercase tracking-[0.04em] text-ink-4">по номеру подключаются публичные реестры (Lursoft, VIES и др.) · поля останутся редактируемыми</p>
          <p className="mono mt-1 text-[9px] uppercase tracking-[0.04em] text-ink-5">демо: 4010… — новая компания · 4000… — уже на площадке (запрос на подключение)</p>
          {mode === "idle" && <button onClick={() => setMode("manual")} className="mono mt-2 text-[11px] uppercase tracking-[0.04em] text-edge hover:underline">или ввести вручную →</button>}
        </div>

        {/* компания уже зарегистрирована — подключение к ней, а не создание */}
        {mode === "registered" && (
          <div className="border border-edge bg-edge-soft p-4">
            <div className="mono mb-1 text-[10px] uppercase tracking-[0.06em] text-edge">компания уже зарегистрирована на NEXX</div>
            <div className="text-[14px] font-semibold">{REGISTERED.name}</div>
            <div className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">{REGISTERED.address}</div>
            <div className="mono mt-2 text-[10px] uppercase tracking-[0.04em] text-ink-4">администратор: <span className="text-ink-3">{REGISTERED.admin}</span></div>
            <p className="mono mt-3 border-l-2 border-edge pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">создать дубликат нельзя · отправьте запрос — администратор подтвердит доступ и назначит вашу роль · интеграции и поставщики настраивает администратор</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => { setMode("idle"); setReg(""); setVat(""); setName(""); setAddress(""); }} className="btn-fx border border-line px-4 py-2.5 text-[12.5px] font-medium hover:border-ink">Отмена</button>
              <button onClick={sendJoin} className="btn-fx flex-1 bg-ink py-2.5 text-[12.5px] font-semibold text-paper hover:bg-edge">Отправить запрос на подключение →</button>
            </div>
          </div>
        )}

        {(mode === "found" || mode === "manual") && (
          <>
            <div className="mono border-l-2 border-warn pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">компания будет добавлена со статусом «требует верификации» (вручную админом → Smart-ID/e-paraksts позже)</div>
            <div><label className={lbl}>Название *</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="SIA …" className={inp} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className={lbl}>VAT номер</label><input value={vat} onChange={(e) => setVat(e.target.value)} placeholder="напр. LV40103456789" className={inp} /></div>
              <Picker label="Страна" options={COUNTRIES} value={country} onChange={setCountry} />
            </div>
            <div><label className={lbl}>Единый юр. адрес</label><input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="улица, город, индекс" className={inp} /><p className="mono mt-1 text-[9px] uppercase tracking-[0.04em] text-ink-5">автоподбор по карте — скоро (в backlog)</p></div>
            <label className="flex cursor-pointer items-start gap-2 text-[12px] text-ink-3"><input type="checkbox" checked={createUnits} onChange={(e) => toggleUnits(e.target.checked)} className="mt-0.5 h-3.5 w-3.5 accent-ink" /> <span>создать структурные единицы (склады) сейчас<br /><span className="mono text-[9px] uppercase tracking-[0.04em] text-ink-5">иначе «Основной склад» создаётся по адресу, остальные — после регистрации</span></span></label>
            {createUnits && (
              <div className="border border-line bg-paper-2 p-3">
                <div className="mono mb-2 text-[9px] uppercase tracking-[0.06em] text-ink-4">структурные единицы · название и адрес</div>
                <div className="space-y-2">
                  {units.map((u, i) => (
                    <div key={i} className="flex gap-2">
                      <input value={u.name} onChange={(e) => setUnit(i, "name", e.target.value)} placeholder="Название (напр. Кухня-1)" className="w-[40%] border border-line bg-paper px-3 py-2 text-[12.5px] outline-none focus:border-ink" />
                      <input value={u.address} onChange={(e) => setUnit(i, "address", e.target.value)} placeholder="Адрес" className="flex-1 border border-line bg-paper px-3 py-2 text-[12.5px] outline-none focus:border-ink" />
                      {units.length > 1 && <button onClick={() => setUnits((x) => x.filter((_, j) => j !== i))} className="mono px-2 text-[12px] text-ink-4 hover:text-neg">✕</button>}
                    </div>
                  ))}
                </div>
                <button onClick={() => setUnits((u) => [...u, { name: "", address: "" }])} className="mono mt-2 text-[11px] uppercase tracking-[0.04em] text-edge hover:underline">+ добавить ещё</button>
              </div>
            )}
            <div className="flex gap-2">
              {editId != null && <button onClick={reset} className="btn-fx border border-line px-4 py-2.5 text-[12.5px] font-medium hover:border-ink">Отмена</button>}
              <button onClick={save} disabled={!canAdd} className={`btn-fx flex-1 py-2.5 text-[12.5px] font-medium ${canAdd ? "bg-pos text-paper hover:opacity-90" : "border border-line text-ink-5"}`}>{editId != null ? "Сохранить изменения" : "+ Добавить компанию"}</button>
            </div>
          </>
        )}
      </div>

      <Link href={next?.href ?? "/onboarding/confirm"} className={`btn-fx mt-6 flex w-full items-center justify-center px-4 py-2.5 text-[12.5px] font-medium ${companies.length ? "bg-ink text-paper hover:bg-edge" : "pointer-events-none border border-line text-ink-5"}`}>Продолжить → {next?.label.toLowerCase() ?? "готово"}{companies.length ? ` (${companies.length})` : ""}</Link>
      <p className="mono mt-2 text-center text-[9px] uppercase tracking-[0.04em] text-ink-5">следующие шаги зависят от ролей ваших компаний</p>
    </OnboardShell>
  );
}
