import { CatalogTabbar } from "@/components/chrome/CatalogTabbar";
import { CatalogSidebar } from "@/components/chrome/CatalogSidebar";
import { Badge } from "@/components/ui";
import { ConnectButton } from "@/components/chrome/ConnectButton";
import { HintBar } from "@/components/chrome/ScreenNav";
import Link from "next/link";
const SPEC=[["Тип","филейная часть"],["Происхождение","Литва · Каунас"],["Категория","охлаждённая"],["Упаковка","вакуум 5–10 кг"],["Срок годности","12 дней при +2°C"],["Сертификаты","EU Quality"]];
export default function Page(){return(<>
  <HintBar ctx="Каталог · Лот" url="nexx.business/catalog/lots/pork-1t" right="group buy · активен"/>
  <CatalogTabbar/>
  <div className="mx-auto flex max-w-shell"><CatalogSidebar/><div className="min-w-0 flex-1 px-6 py-6">
    <Link href="/lots/mine" className="mono mb-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-ink-4 hover:text-ink">← вернуться к лотам</Link>
    <div className="grid grid-cols-[1fr_340px] gap-8">
      <div>
        <Badge tone="lot">Group Buy</Badge>
        <h1 className="mb-2 mt-3 text-[26px] font-medium tracking-[-0.02em]">Свинина филейная · 1 тонна</h1>
        <Link href="/catalog/supplier" className="mono mb-5 inline-block text-[11px] uppercase tracking-[0.05em] text-edge hover:underline">UAB Kaunas Mesa · профиль поставщика →</Link>
        <div className="border border-lot bg-lot-soft p-5">
          <div className="mono text-[24px] font-semibold text-lot">€ 4.80 <span className="text-[13px] text-ink-4 line-through">€ 6.20</span> <span className="text-[12px] font-normal text-ink-4">/ кг</span></div>
          <div className="mono my-3 h-2 bg-paper-3"><div className="h-full bg-lot" style={{width:"68%"}}/></div>
          <div className="mono flex justify-between text-[11px] uppercase tracking-[0.04em] text-ink-4"><span>680 кг разобрано · 320 осталось</span><span>68%</span></div>
        </div>

        {/* participants hidden */}
        <div className="mt-6 border border-line">
          <div className="mono flex items-center justify-between border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4"><span>участники · 7</span><span className="flex items-center gap-1.5 text-ink-5">🔒 список скрыт</span></div>
          {[1,2,3,4,5,6,7].map((i)=>(<div key={i} className="flex items-center justify-between border-b border-line px-4 py-2.5 text-[12.5px] last:border-b-0"><span className="flex items-center gap-2 text-ink-4"><span className="flex h-6 w-6 items-center justify-center bg-paper-3 text-[10px]">🔒</span>Скрыт покупатель #{i}</span><span className="mono text-ink-4">•• кг</span></div>))}
          <div className="mono bg-paper-2 px-4 py-2.5 text-[10px] uppercase leading-relaxed tracking-[0.04em] text-ink-4">имена участников и объёмы видит только организатор лота · открытие списка доступно на premium-пакете</div>
        </div>

        {/* product description + specs */}
        <div className="mt-6 border border-line">
          <div className="mono border-b border-line bg-paper-2 px-4 py-2.5 text-[10px] uppercase tracking-[0.1em] text-ink-4">о товаре</div>
          <p className="border-b border-line px-4 py-3 text-[13px] leading-relaxed text-ink-3">Совместная закупка тонны охлаждённой свинины филейной части по оптовой цене −22%. Минимальная партия участника — 20 кг. Лот закрывается при наборе тонны или по истечении срока сбора.</p>
          <div className="grid grid-cols-2">{SPEC.map(([k,v],i)=>(<div key={k} className={`flex justify-between border-b border-line px-4 py-2.5 text-[12.5px] ${i%2===0?"border-r":""}`}><span className="mono uppercase tracking-[0.04em] text-ink-4">{k}</span><span className="font-medium">{v}</span></div>))}</div>
        </div>
      </div>

      <div className="h-fit border border-line p-5">
        <div className="mono mb-3 text-[10px] uppercase tracking-[0.1em] text-ink-4">условия лота</div>
        {[["Осталось","18ч 24м"],["Участников","7"],["Мин. партия","20 кг"],["Экономия","−22%"]].map(([k,v])=>(<div key={k} className="mb-2 flex justify-between text-[12.5px]"><span className="text-ink-4">{k}</span><span className="mono font-semibold">{v}</span></div>))}
        <div className="mt-4">
          <ConnectButton label="Присоединиться к лоту" title="Свинина филейная · 1 тонна" subtitle="group buy · ваши параметры участия"
            fields={[
              { type: "select", label: "Ваш ресторан / точка", options: ["Gobi Restaurant · Brīvības 152", "Gobi · Čaka iela", "Все точки"] },
              { type: "select", label: "Ваш объём (предзаполнено)", options: ["120 кг", "20 кг", "50 кг", "100 кг", "200 кг"] },
              { type: "select", label: "Доставка (предзаполнено)", options: ["На точку Brīvības 152", "Самовывоз со склада"] },
              { type: "text", label: "Комментарий организатору", placeholder: "необязательно" },
            ]} />
        </div>
        <p className="mono mt-3 text-center text-[9px] uppercase leading-relaxed tracking-[0.04em] text-ink-5">параметры заполнены автоматически · можно изменить перед отправкой</p>
      </div>
    </div>
  </div></div></>);}
