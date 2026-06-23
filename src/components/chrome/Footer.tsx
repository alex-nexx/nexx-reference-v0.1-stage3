const COLS = [
  ["Каталоги", ["Каталог товаров", "Каталог услуг", "Group Buy лоты", "Запросы и тендеры"]],
  ["Рынок", ["База компаний", "App Market", "Партнёры", "Стать поставщиком"]],
  ["Компания", ["О NEXX", "Новости", "Контакты", "Документация"]],
  ["Правовое", ["Правила покупки товаров и услуг", "Правила продажи товаров", "Правила продажи услуг", "Правила размещения приложений в App Market", "Условия", "Приватность", "Cookies", "e-Agreements"]],
] as const;

export function Footer() {
  return (
    <footer className="mx-auto max-w-shell border-t-2 border-ink px-6">
      <div className="grid grid-cols-4 gap-6 py-7">
        {COLS.map(([h, links]) => (
          <div key={h} className="flex flex-col gap-2">
            <div className="mono mb-1 text-[10px] uppercase tracking-[0.1em] text-ink-4">{h}</div>
            {links.map((l) => (
              <a key={l} href="#" className="text-[12.5px] text-ink-3 hover:text-ink">{l}</a>
            ))}
          </div>
        ))}
      </div>
      <div className="mono flex items-center justify-between border-t border-line py-4 text-[10.5px] tracking-[0.03em] text-ink-4">
        <span>SIA NEXX Ecosystem · рег. № 40203709119 · support@nexx.business</span>
        <span><b className="text-ink">LV</b> · LT · EE</span>
      </div>
    </footer>
  );
}
