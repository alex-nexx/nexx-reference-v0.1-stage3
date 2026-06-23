"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WORKSPACE_DOMAINS, WORKSPACE_APPS } from "@/lib/screens";
import { useMode, MODES } from "@/components/chrome/ModeContext";

const healthDot = { pos: "bg-pos", warn: "bg-warn", neg: "bg-neg" } as const;

export function Sidebar() {
  const pathname = usePathname();
  const { company, mode, setMode } = useMode();
  const roleModes = MODES.filter((m) => company.modes.includes(m.id));
  return (
    <aside className="flex w-[252px] flex-shrink-0 flex-col border-r border-line bg-paper">
      <div className="flex items-center gap-2 border-b border-line px-3 py-3">
        <span className="mono flex h-7 w-7 items-center justify-center bg-ink text-[10px] font-semibold text-paper">{company.initials}</span>
        <span className="flex-1 truncate text-[13px] font-semibold">{company.name}</span>
        <span className="mono text-[10px] text-ink-4">⌄</span>
      </div>
      <div className="border-b border-line px-3 py-2.5">
        <div className="mono mb-1.5 text-[8.5px] uppercase tracking-[0.1em] text-ink-4">режим компании</div>
        <div className="flex flex-wrap gap-[3px]">
          {roleModes.map((m) => {
            const on = m.id === mode;
            return (
              <button key={m.id} onClick={() => setMode(m.id)} className={`flex items-center gap-1 border px-[7px] py-[3px] text-[10.5px] ${on ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink-4 hover:border-ink-4 hover:text-ink"}`}>
                <span className={`h-1.5 w-1.5 ${on ? "bg-paper" : m.dot}`} />{m.label}
              </button>
            );
          })}
        </div>
      </div>
      <nav className="flex-1 overflow-auto py-3">
        <Link href="/app/pulse" className={navCls(pathname === "/app/pulse")}>
          <span className="text-ink-4">◎</span> Пульс бизнеса
        </Link>
        <GroupLabel>домены · miniapps</GroupLabel>
        {WORKSPACE_DOMAINS.map((d) => {
          const open = pathname.startsWith(d.base);
          return (
            <div key={d.label}>
              <Link href={d.sections[0].path} className={navCls(open)}>
                <span className="text-ink-4">◇</span>
                <span className="flex-1">{d.label}</span>
                <span className={`h-1.5 w-1.5 ${healthDot[d.health]}`} />
              </Link>
              {open && (
                <div className="mb-1 ml-[26px] border-l border-line">
                  {d.sections.map((s) => {
                    const active = pathname === s.path;
                    return (
                      <Link key={s.path} href={s.path} className={`block py-[7px] pl-3 pr-4 text-[12.5px] ${active ? "-ml-px font-semibold text-ink shadow-[inset_2px_0_0_theme(colors.ink.DEFAULT)]" : "text-ink-4 hover:text-ink"}`}>{s.label}</Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        <GroupLabel>приложения · app market</GroupLabel>
        {WORKSPACE_APPS.map((a) => {
          const open = pathname.startsWith(a.base);
          return (
            <div key={a.label}>
              <Link href={a.sections[0].path} className={navCls(open)}>
                <span className="text-ai">◈</span>
                <span className="flex-1">{a.label}</span>
              </Link>
              {open && (
                <div className="mb-1 ml-[26px] border-l border-line">
                  {a.sections.map((s) => {
                    const active = pathname === s.path;
                    return (
                      <Link key={s.path} href={s.path} className={`block py-[7px] pl-3 pr-4 text-[12.5px] ${active ? "-ml-px font-semibold text-ink shadow-[inset_2px_0_0_theme(colors.ai.DEFAULT)]" : "text-ink-4 hover:text-ink"}`}>{s.label}</Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        <GroupLabel>управление</GroupLabel>
        <Link href="/app/settings/profile" className={navCls(pathname.startsWith("/app/settings"))}>
          <span className="text-ink-4">⚙</span> Настройки компании
        </Link>
      </nav>
      <div className="flex items-center gap-2.5 border-t border-line px-3 py-3">
        <span className="mono flex h-7 w-7 items-center justify-center bg-ink text-[10px] font-semibold text-paper">KT</span>
        <div><div className="text-[12px] font-medium">Konstantin T.</div><div className="mono text-[10px] text-ink-4">k@gobi.lv</div></div>
      </div>
    </aside>
  );
}
function navCls(active: boolean) {
  return `flex items-center gap-2.5 px-4 py-2 text-[13px] ${active ? "bg-paper-2 font-semibold text-ink" : "text-ink-3 hover:text-ink"}`;
}
function GroupLabel({ children }: { children: React.ReactNode }) {
  return <div className="mono px-4 pb-1 pt-4 text-[9px] uppercase tracking-[0.1em] text-ink-5">{children}</div>;
}
