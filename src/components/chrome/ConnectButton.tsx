"use client";
import { useState } from "react";

export type ConnectField =
  | { type: "select"; label: string; options: string[] }
  | { type: "multi"; label: string; options: string[] }
  | { type: "text"; label: string; placeholder?: string };

export type ConnectConfig = { title: string; subtitle: string; fields: ConnectField[]; accent?: "ink" | "svc" };

export function ConnectModal({ open, onClose, config, onSent }: { open: boolean; onClose: () => void; config: ConnectConfig; onSent?: () => void }) {
  const [sent, setSent] = useState(false);
  const [multi, setMulti] = useState<Record<string, string[]>>({});
  const accent = config.accent ?? "ink";
  const accentBg = accent === "svc" ? "bg-svc" : "bg-ink";
  const accentBorder = accent === "svc" ? "border-svc" : "border-ink";
  const toggle = (l: string, o: string) =>
    setMulti((m) => { const cur = m[l] ?? []; return { ...m, [l]: cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o] }; });
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink/40 p-4" onClick={onClose}>
      <div className="max-h-[88vh] w-[520px] overflow-auto border border-line bg-paper" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between border-b border-line px-6 py-4">
          <div>
            <div className="mono mb-1 text-[10px] uppercase tracking-[0.1em] text-ink-4">запрос на подключение</div>
            <div className="text-[16px] font-semibold tracking-[-0.02em]">{config.title}</div>
            <div className="mono mt-0.5 text-[10px] uppercase tracking-[0.04em] text-ink-4">{config.subtitle}</div>
          </div>
          <button onClick={onClose} className="mono text-[16px] text-ink-4 hover:text-ink">✕</button>
        </div>
        {sent ? (
          <div className="px-6 py-12 text-center">
            <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center ${accentBg} text-[22px] text-paper`}>✓</div>
            <div className="text-[16px] font-semibold">Запрос отправлен</div>
            <p className="mono mx-auto mt-2 max-w-[340px] text-[11px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">заявка ушла поставщику. после подтверждения связь станет активной — можно будет оформлять заказы</p>
            <button onClick={() => { setSent(false); onClose(); }} className="btn-fx mt-6 border border-line px-5 py-2 text-[12.5px] font-medium hover:border-ink">Закрыть</button>
          </div>
        ) : (
          <div className="px-6 py-5">
            <p className="mono mb-5 border-l-2 border-line pl-3 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">поля формы заданы поставщиком · он решает, что заполнить перед рассмотрением заявки</p>
            <div className="space-y-4">
              {config.fields.map((f) => (
                <div key={f.label}>
                  <label className="mono text-[10px] uppercase tracking-[0.06em] text-ink-4">{f.label}</label>
                  {f.type === "text" && <input placeholder={f.placeholder} className="mt-1.5 w-full border border-line bg-paper px-3 py-2.5 text-[13px] outline-none focus:border-ink" />}
                  {f.type === "select" && <div className="mt-1.5 flex items-center justify-between border border-line bg-paper px-3 py-2.5 text-[13px]"><span className="text-ink-4">{f.options[0]}</span><span className="mono text-ink-4">⌄</span></div>}
                  {f.type === "multi" && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {f.options.map((o) => { const on = (multi[f.label] ?? []).includes(o); return (
                        <button key={o} onClick={() => toggle(f.label, o)} className={`mono border px-2.5 py-1.5 text-[11px] ${on ? `${accentBorder} ${accentBg} text-paper` : "border-line text-ink-4 hover:border-ink"}`}>{on ? "✓ " : ""}{o}</button>
                      );})}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-2">
              <button onClick={onClose} className="btn-fx flex-1 border border-line py-2.5 text-[13px] font-medium hover:border-ink">Отмена</button>
              <button onClick={() => { setSent(true); onSent?.(); }} className={`btn-fx flex-1 ${accentBg} py-2.5 text-[13px] font-semibold text-paper hover:opacity-90`}>Отправить запрос</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ConnectButton({ label, accent = "ink", ...config }: { label: string } & ConnectConfig) {
  const [open, setOpen] = useState(false);
  const accentBg = accent === "svc" ? "bg-svc" : "bg-ink";
  return (
    <>
      <button onClick={() => setOpen(true)} className={`btn-fx ${accentBg} px-4 py-2.5 text-[13px] font-semibold text-paper hover:opacity-90`}>{label}</button>
      <ConnectModal open={open} onClose={() => setOpen(false)} config={{ accent, ...config }} />
    </>
  );
}
