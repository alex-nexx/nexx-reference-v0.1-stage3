import { ReactNode } from "react";

type Tone = "ink" | "edge" | "pos" | "neg" | "warn" | "promo" | "lot" | "svc" | "partner" | "ai" | "vendor";

const softBg: Record<Tone, string> = {
  ink: "bg-paper-2 text-ink-4 border-line",
  edge: "bg-edge-soft text-edge border-edge",
  pos: "bg-pos-soft text-pos border-pos",
  neg: "bg-neg-soft text-neg border-neg",
  warn: "bg-warn-soft text-warn border-warn",
  promo: "bg-promo-soft text-promo border-promo",
  lot: "bg-lot-soft text-lot border-lot",
  svc: "bg-svc-soft text-svc border-svc",
  partner: "bg-partner-soft text-partner border-partner",
  ai: "bg-ai-soft text-ai border-ai",
  vendor: "bg-vendor-soft text-vendor border-vendor",
};

export function Badge({ children, tone = "ink" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span className={`badge-fx mono inline-flex items-center border px-[6px] py-[1px] text-[9px] uppercase tracking-[0.06em] ${softBg[tone]}`}>
      {children}
    </span>
  );
}

export function StatusTag({ children, tone }: { children: ReactNode; tone: Tone }) {
  return <Badge tone={tone}>{children}</Badge>;
}

export function Button({
  children,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
}) {
  const styles = {
    primary: "bg-ink text-paper border border-ink hover:bg-edge hover:border-edge",
    outline: "bg-paper text-ink border border-line-2 hover:border-ink",
    ghost: "bg-transparent text-ink-4 border border-transparent hover:text-ink",
  }[variant];
  return (
    <button className={`btn-fx inline-flex items-center justify-center gap-2 px-4 py-2 text-[12.5px] font-medium ${styles} ${className}`}>
      {children}
    </button>
  );
}

export function Card({ children, className = "", accent }: { children: ReactNode; className?: string; accent?: Tone }) {
  const border = accent ? `border-${accent}` : "border-line";
  return <div className={`relative border ${border} bg-paper hover:border-ink ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow mb-1.5">{children}</div>;
}

export function SectionHead({ eyebrow, title, link }: { eyebrow: string; title: string; link?: string }) {
  return (
    <div className="mb-3.5 flex items-end justify-between border-b border-line pb-2.5">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <div className="text-[18px] font-medium tracking-[-0.015em]">{title}</div>
      </div>
      {link && <span className="mono text-[10.5px] uppercase tracking-[0.06em] text-ink-4">{link}</span>}
    </div>
  );
}
