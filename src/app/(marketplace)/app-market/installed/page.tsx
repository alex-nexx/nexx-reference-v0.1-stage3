"use client";
import { Badge } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { SectionHead } from "@/components/ui";
import Link from "next/link";
const TABS=[{label:"Главная",href:"/app-market"},{label:"Analytics",href:"/app-market/analytics",count:"5"},{label:"Operations",href:"/app-market/operations",count:"6"},{label:"Finance",href:"/app-market/finance",count:"3"},{label:"Установленные",href:"/app-market/installed",count:"2"}];
type A={l:string;n:string;c:string;plan:string;since:string;open:string};
const APPS:A[]=[
  {l:"R",n:"RestoAudit.ai",c:"Analytics · COG",plan:"Pro · € 49/мес",since:"с 03.2026",open:"/app/restoaudit/dashboard"},
  {l:"C",n:"CalcBuilder",c:"Operations · кухня",plan:"Standard · € 29/мес",since:"с 04.2026",open:"/app/calcbuilder"},
];
export default function Page(){return(<>
  <HintBar ctx="App Market · Установленные" url="nexx.business/app-market/installed" right="2 установлено"/>
  <SectionHeader crumb="App Market" base="/app-market" tabs={TABS} searchPlaceholder="Поиск по приложениям…"/>
  <div className="mx-auto max-w-shell px-6 py-6">
    <SectionHead eyebrow="приложения · активные подписки" title="Установленные · 2"/>
    <div className="grid grid-cols-2 gap-3">
      {APPS.map((a)=>(
        <div key={a.n} className="flex flex-col border border-ai bg-ai-soft p-4">
          <div className="flex items-start gap-3.5">
            <span className="flex h-12 w-12 items-center justify-center bg-ai text-[18px] font-semibold text-paper">{a.l}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2"><span className="text-[14px] font-semibold">{a.n}</span><Badge tone="pos">установлено</Badge></div>
              <div className="mono my-1.5 text-[9px] uppercase tracking-[0.05em] text-ai">{a.c}</div>
              <div className="mono text-[10px] uppercase tracking-[0.04em] text-ink-4">{a.plan} · {a.since}</div>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Link href={a.open} className="btn-fx flex-1 bg-ink py-2 text-center text-[12px] font-semibold text-paper hover:bg-edge">Открыть →</Link>
            <Link href="/app-market/restoaudit" className="btn-fx border border-line-2 px-3 py-2 text-[12px] font-medium hover:border-ink">Настроить</Link>
          </div>
        </div>
      ))}
    </div>
  </div></>);}
