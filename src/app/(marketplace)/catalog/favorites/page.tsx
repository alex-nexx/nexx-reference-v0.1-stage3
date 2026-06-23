import { CatalogTabbar } from "@/components/chrome/CatalogTabbar";
import { CatalogSidebar } from "@/components/chrome/CatalogSidebar";
import { ProductGrid, type Prod } from "@/components/chrome/ProductGrid";
import { SectionHead } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
const PRODS:Prod[]=[{sup:"SIA REATON FOOD",name:"Говядина филе охлаждённое",price:"€ 18.40"},{sup:"SIA SALAS ZIVIS",name:"Лосось норвежский",price:"€ 22.80"},{sup:"SIA AMBER",name:"Оливковое масло 5л",price:"€ 31.20"},{sup:"SIA RODANS",name:"Говядина рибай dry-aged",price:"€ 32.50"},{sup:"SIA SANITEX",name:"Мука пшеничная 25кг",price:"€ 14.60"},{sup:"AS RĪGAS PIENA",name:"Сыр пармезан 18 мес",price:"€ 34.20"}];
export default function Page(){return(<>
  <HintBar ctx="Каталог · Избранное" url="nexx.business/catalog/favorites" right="42 позиции"/>
  <CatalogTabbar/>
  <div className="mx-auto flex max-w-shell"><CatalogSidebar/><div className="min-w-0 flex-1 px-6 py-6">
    <SectionHead eyebrow="сохранённые позиции" title="Избранное · 42"/>
    <ProductGrid products={PRODS} pages={6}/>
  </div></div></>);}
