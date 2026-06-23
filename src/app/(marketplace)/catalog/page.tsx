"use client";
import { CatalogTabsProvider, CatalogNav } from "@/components/chrome/CatalogTabs";
import { CatalogTabHost } from "@/components/chrome/CatalogViews";
import { HintBar } from "@/components/chrome/ScreenNav";
import Link from "next/link";
export default function Page(){
  return(
    <CatalogTabsProvider>
      <HintBar ctx="Каталог товаров" url="nexx.business/catalog" right="разделы + открытые карточки · ← назад"/>
      <div className="sticky top-[54px] z-30 bg-paper">
        <div className="border-b border-line bg-paper"><div className="mx-auto max-w-shell px-6"><div className="mono flex items-center gap-2 py-2 text-[10px] uppercase tracking-[0.05em] text-ink-4"><Link href="/" className="hover:text-ink">Главная</Link><span className="text-line-3">/</span><span className="text-ink">Каталог товаров</span></div></div></div>
        <CatalogNav/>
      </div>
      <CatalogTabHost/>
    </CatalogTabsProvider>
  );
}
