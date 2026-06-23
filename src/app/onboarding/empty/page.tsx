import Link from "next/link";
import { Button, StatusTag } from "@/components/ui";
const CHECK:[string,string,boolean][]=[["Компания зарегистрирована","SIA Gobi Restaurant",true],["Подключить первого поставщика","из каталога или приглашение",false],["Создать первый заказ","Procurement → Заказы",false],["Активировать Finance / PEPPOL","compliance",false],["Пригласить команду","People",false]];
const DOM=["Procurement","Sales","Customers","People","Finance"];
export default function Page(){return(
  <div className="min-h-screen bg-paper-2">
    <nav className="border-b border-line bg-paper"><div className="mx-auto flex h-[54px] max-w-[900px] items-center justify-between px-6"><Link href="/" className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.04em]"><span className="relative h-3.5 w-3.5 bg-ink"><span className="absolute right-0 top-0 h-[5px] w-[5px] bg-edge"/></span>NEXX</Link><span className="mono text-[10px] uppercase tracking-[0.08em] text-ink-4">workspace создан</span></div></nav>
    <div className="mx-auto max-w-[760px] px-6 py-12">
      <div className="mono mb-2 text-[10px] uppercase tracking-[0.12em] text-edge">D3 · базовый онбординг</div>
      <h1 className="text-[26px] font-medium tracking-[-0.02em]">Добро пожаловать, Gobi Restaurant</h1>
      <p className="mt-1 text-[13px] text-ink-3">Workspace готов. Выполните шаги ниже, чтобы запустить закупки.</p>
      <div className="mt-7 border border-line bg-paper">
        <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">чек-лист запуска · 1 / 5</div>
        {CHECK.map(([t,s,done],i)=>(<div key={i} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0"><span className={`flex h-5 w-5 items-center justify-center border ${done?"border-pos bg-pos text-[11px] text-paper":"border-ink-3"}`}>{done?"✓":""}</span><div className="flex-1"><div className={`text-[13px] font-medium ${done?"text-ink-4 line-through":""}`}>{t}</div><div className="mono text-[9px] uppercase tracking-[0.04em] text-ink-4">{s}</div></div>{!done&&i===1?<StatusTag tone="edge">начать</StatusTag>:null}</div>))}
      </div>
      <div className="mt-6 mono mb-2 text-[10px] uppercase tracking-[0.1em] text-ink-4">домены workspace</div>
      <div className="grid grid-cols-5 gap-2">{DOM.map((d)=>(<div key={d} className="border border-line bg-paper px-3 py-4 text-center text-[12px] font-medium">{d}</div>))}</div>
      <Link href="/app/pulse"><Button className="mt-7 w-full justify-center">Перейти в Пульс →</Button></Link>
    </div>
  </div>);}
