"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MARKETPLACE_NAV } from "@/lib/screens";
import { useMode, MODES, MODE_BY_ID, type Mode, type Company } from "@/components/chrome/ModeContext";
import { useCart } from "@/components/chrome/CartContext";
import { useSession } from "@/components/chrome/SessionContext";

function CartChip() {
  const { count } = useCart();
  return (
    <Link href="/catalog/cart" className="btn-fx relative flex items-center gap-1.5 border border-line-2 px-3 py-[7px] text-[12.5px] font-medium text-ink hover:border-ink" title="Корзина">
      Корзина
      {count > 0 && <span className="mono flex h-[18px] min-w-[18px] items-center justify-center bg-edge px-1 text-[10px] font-semibold text-paper">{count}</span>}
    </Link>
  );
}

// Per-company mode picker — popup with the full role name.
// Shows ONLY the roles a company holds; single-role companies render a static pill.
function CompanyModePicker({ company, value, onPick }: { company: Company; value: Mode; onPick: (m: Mode) => void }) {
  const [open, setOpen] = useState(false);
  const cur = MODE_BY_ID[value];
  const allowed = MODES.filter((m) => company.modes.includes(m.id));

  if (allowed.length <= 1) {
    return (
      <div className="flex items-center gap-1.5 border border-line bg-paper-2 px-2 py-1" title={cur.label}>
        <span className={`h-2 w-2 ${cur.dot}`} />
        <span className="text-[11px]">{cur.label}</span>
      </div>
    );
  }
  return (
    <div className="relative">
      <button
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
        className="btn-fx flex items-center gap-1.5 border border-line-2 bg-paper px-2 py-1 hover:border-ink"
      >
        <span className={`h-2 w-2 ${cur.dot}`} />
        <span className="text-[11px] font-medium">{cur.label}</span>
        <span className="mono text-[9px] text-ink-4">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-[60]" onClick={(e) => { e.stopPropagation(); setOpen(false); }} />
          <div className="absolute right-0 top-full z-[70] mt-1 w-[190px] border border-line bg-paper shadow-[0_8px_24px_rgba(10,10,12,0.16)]">
            <div className="mono border-b border-line bg-paper-2 px-3 py-1.5 text-[8px] uppercase tracking-[0.08em] text-ink-4">режим компании</div>
            {allowed.map((m) => {
              const on = m.id === value;
              return (
                <button
                  key={m.id}
                  onClick={(e) => { e.stopPropagation(); onPick(m.id); setOpen(false); }}
                  className={`flex w-full items-center gap-2 border-b border-line px-3 py-2 text-left text-[12px] last:border-b-0 ${on ? "bg-edge-soft font-semibold" : "hover:bg-paper-2"}`}
                >
                  <span className={`h-2 w-2 ${m.dot}`} />
                  <span className="flex-1">{m.label}</span>
                  {on && <span className="mono text-[10px] text-edge">✓</span>}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function ProfileMenu() {
  const { mode, company, companies, setCompany, companyMode, setCompanyMode } = useMode();
  const { logout } = useSession();
  const [open, setOpen] = useState(false);
  const curMode = MODES.find((m) => m.id === mode)!;
  return (
    <div className="relative">
      {/* chip: avatar · company · current mode */}
      <button onClick={() => setOpen((o) => !o)} className={`btn-fx flex items-center gap-2 border py-1 pl-1 pr-2 ${open ? "border-ink" : "border-line-2 hover:border-ink"}`}>
        <span className="mono flex h-7 w-7 items-center justify-center bg-ink text-[10px] font-semibold text-paper">KT</span>
        <span className="flex flex-col items-start leading-none">
          <span className="text-[12px] font-semibold">{company.name}</span>
          <span className="mono mt-0.5 flex items-center gap-1 text-[9px] uppercase tracking-[0.04em] text-ink-4"><span className={`h-1.5 w-1.5 ${curMode.dot}`} />{curMode.label}</span>
        </span>
        <span className="mono text-[10px] text-ink-4">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-50 mt-1 w-[330px] border border-line bg-paper shadow-[0_8px_24px_rgba(10,10,12,0.14)]">
            {/* identity */}
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
              <span className="mono flex h-9 w-9 items-center justify-center bg-ink text-[12px] font-semibold text-paper">KT</span>
              <div className="min-w-0"><div className="text-[13px] font-semibold">Konstantin</div><div className="mono truncate text-[10px] text-ink-4">konstantin@nexxecosystem.com</div></div>
            </div>

            {/* companies + per-company mode switch */}
            <div className="mono flex items-center justify-between border-b border-line bg-paper-2 px-4 py-2 text-[9px] uppercase tracking-[0.08em] text-ink-4">
              <span>Компания</span>
              <span>режим →</span>
            </div>
            {[...companies].sort((a, b) => (a.id === company.id ? -1 : b.id === company.id ? 1 : 0)).map((c) => {
              const active = c.id === company.id;
              return (
                <div key={c.id} className={`flex items-center gap-2 border-b border-line px-4 py-2.5 ${active ? "bg-edge-soft" : ""}`}>
                  <button onClick={() => setCompany(c.id)} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                    <span className={`mono flex h-7 w-7 items-center justify-center text-[10px] font-semibold ${active ? "bg-ink text-paper" : "bg-paper-3 text-ink-3"}`}>{c.initials}</span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`truncate text-[12.5px] ${active ? "font-semibold" : ""}`}>{c.name}</span>
                        {active && <span className="mono text-[8px] uppercase tracking-[0.06em] text-edge">активна</span>}
                      </div>
                      {active ? (
                        <div className="mono truncate text-[9px] uppercase tracking-[0.04em] text-ink-4">{c.kind}</div>
                      ) : (
                        <div className="mono flex items-center gap-1 truncate text-[9px] uppercase tracking-[0.04em] text-ink-4">
                          <span className={`h-1.5 w-1.5 ${MODE_BY_ID[companyMode(c.id)].dot}`} />
                          {MODE_BY_ID[companyMode(c.id)].label}
                        </div>
                      )}
                    </div>
                  </button>
                  {active && <CompanyModePicker company={c} value={companyMode(c.id)} onPick={(m) => setCompanyMode(c.id, m)} />}
                </div>
              );
            })}

            {/* links */}
            <Link href="/companies/profile" onClick={() => setOpen(false)} className="block border-t border-line px-4 py-2.5 text-[12.5px] hover:bg-paper-2">Профиль компании</Link>
            <Link href="/app/settings/profile" onClick={() => setOpen(false)} className="block border-t border-line px-4 py-2.5 text-[12.5px] hover:bg-paper-2">Настройки</Link>
            <Link href="/" onClick={() => { logout(); setOpen(false); }} className="block border-t border-line px-4 py-2.5 text-[12.5px] text-neg hover:bg-paper-2">Выйти</Link>
          </div>
        </>
      )}
    </div>
  );
}

export function Topbar() {
  const pathname = usePathname();
  const { authed } = useSession();
  return (
    <nav className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-[54px] max-w-shell items-center gap-1 px-6">
        <Link href="/" className="flex items-center gap-2 pr-6 text-[15px] font-semibold tracking-[-0.04em] text-ink">
          <span className="relative h-3.5 w-3.5 bg-ink">
            <span className="absolute right-0 top-0 h-[5px] w-[5px] bg-edge" />
          </span>
          NEXX
        </Link>
        <div className="flex flex-1">
          {MARKETPLACE_NAV.map((n) => {
            const active = pathname.startsWith(n.path);
            return (
              <Link
                key={n.path}
                href={n.path}
                className={`-mb-px flex h-[54px] items-center gap-1.5 border-b px-3.5 text-[12.5px] font-medium ${
                  active ? "border-ink text-ink" : "border-transparent text-ink-3 hover:text-ink"
                }`}
              >
                {n.label}
                <span className="mono border border-line bg-paper-2 px-[5px] py-px text-[10px] text-ink-5">{n.count}</span>
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          {authed ? (
            <>
              <CartChip />
              <Link href="/app/pulse" className="btn-fx flex items-center gap-1.5 border border-ink bg-ink px-3 py-[9px] text-[12.5px] font-medium text-paper hover:bg-edge hover:border-edge">
                <span className="text-[14px] leading-none">⊞</span> My Dashboard
              </Link>
              <ProfileMenu />
            </>
          ) : (
            <>
              <Link href="/auth/login" className="btn-fx border border-line-2 px-3.5 py-[7px] text-[12.5px] font-medium text-ink hover:border-ink">Войти</Link>
              <Link href="/auth/register" className="btn-fx border border-ink bg-ink px-3.5 py-[7px] text-[12.5px] font-medium text-paper hover:bg-edge hover:border-edge">Регистрация</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
