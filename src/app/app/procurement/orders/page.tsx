import { HintBar } from "@/components/chrome/ScreenNav";
import { StatusTag, Button } from "@/components/ui";

const ORDERS: [string, string, string, string, string, "pos" | "warn" | "neg"][] = [
  ["ORD-0042", "SIA REATON FOOD", "27 may · 14:22", "8", "€ 1,248.00", "warn"],
  ["ORD-0041", "SIA SANITEX", "27 may · 11:08", "12", "€ 3,420.50", "pos"],
  ["ORD-0040", "SIA RODANS", "26 may · 16:45", "5", "€ 845.20", "neg"],
  ["ORD-0039", "SIA AMBER DISTRIBUTION", "25 may · 09:30", "14", "€ 2,150.00", "pos"],
  ["ORD-0038", "SIA STANBEV INTERNATIONAL", "24 may · 17:12", "6", "€ 980.00", "pos"],
  ["ORD-0037", "SIA PRIKE LATVIA", "24 may · 10:01", "9", "€ 1,640.00", "pos"],
  ["ORD-0036", "AS Konig Distribution", "23 may · 14:55", "11", "€ 2,420.30", "pos"],
  ["ORD-0035", "SIA Cesars", "23 may · 08:20", "4", "€ 320.00", "warn"],
];
const LABEL = { pos: "Принят", warn: "Ожидает", neg: "Несоотв" } as const;
export default function Orders() {
  return (
    <>
      <HintBar ctx="Procurement · Заказы" url="app.nexx.business/procurement/orders" right="42 заказа · 12 ожидают" />
      <div className="px-6 py-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h1 className="text-[22px] font-medium tracking-[-0.02em]">Заказы</h1>
              <div className="mono mt-1 text-[11px] uppercase tracking-[0.05em] text-ink-4">42 заказа · 12 ожидают · sync 22:18</div>
            </div>
            <div className="flex gap-2"><Button variant="outline">Импорт CSV</Button><Button variant="outline">Экспорт</Button><Button>+ Новый заказ</Button></div>
          </div>
          <div className="border border-line bg-paper">
            <div className="mono grid grid-cols-[110px_1fr_140px_70px_110px_110px] gap-2 border-b border-line bg-paper-2 px-4 py-2.5 text-[9.5px] uppercase tracking-[0.06em] text-ink-4">
              <span>№</span><span>Поставщик</span><span>Дата</span><span>Поз.</span><span>Сумма</span><span>Статус</span>
            </div>
            {ORDERS.map(([no, sup, date, items, sum, tone], i) => (
              <div key={i} className="grid grid-cols-[110px_1fr_140px_70px_110px_110px] items-center gap-2 border-b border-line px-4 py-3 text-[12.5px] last:border-b-0 hover:bg-paper-2">
                <span className="mono">{no}</span><span className="font-medium">{sup}</span><span className="mono text-ink-4">{date}</span><span className="mono">{items}</span><span className="mono font-semibold">{sum}</span><span><StatusTag tone={tone}>{LABEL[tone]}</StatusTag></span>
              </div>
            ))}
          </div>
        </div>
    </>
  );
}
