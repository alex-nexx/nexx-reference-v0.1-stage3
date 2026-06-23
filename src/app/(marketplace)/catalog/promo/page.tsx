import { CatalogTabbar } from "@/components/chrome/CatalogTabbar";
import { CatalogSidebar } from "@/components/chrome/CatalogSidebar";
import { ProductGrid, type Prod } from "@/components/chrome/ProductGrid";
import { SectionHead } from "@/components/ui";
import { HintBar } from "@/components/chrome/ScreenNav";
const PRODS:Prod[]=[{sup:"SIA REATON FOOD",name:"Курица филе охлаждённое",price:"€ 8.70",badge:"−22%",tone:"promo"},{sup:"SIA PRIKE LATVIA",name:"Спаржа зелёная сезон",price:"€ 9.40",badge:"−15%",tone:"promo"},{sup:"AS RĪGAS PIENA",name:"Сыр пармезан 18 мес",price:"€ 34.20",badge:"−10%",tone:"promo"},{sup:"SIA STANBEV INT.",name:"Виски Bourbon Special",price:"€ 28.50",badge:"SPONSORED",tone:"edge"},{sup:"SIA AMBER",name:"Оливковое масло 5л",price:"€ 27.90",badge:"−12%",tone:"promo"},{sup:"SIA SANITEX",name:"Мука пшеничная 25кг",price:"€ 12.40",badge:"−8%",tone:"promo"},{sup:"SIA RODANS",name:"Свинина карбонад",price:"€ 7.20",badge:"−18%",tone:"promo"},{sup:"SIA Salas Zivis",name:"Креветки тигровые",price:"€ 24.50",badge:"−14%",tone:"promo"}];
export default function Page(){return(<>
  <HintBar ctx="Каталог · Акции и спецпредложения" url="nexx.business/catalog/promo" right="28 предложений"/>
  <CatalogTabbar/>
  <div className="mx-auto flex max-w-shell"><CatalogSidebar/><div className="min-w-0 flex-1 px-6 py-6">
    <SectionHead eyebrow="спецпредложения · скидки · sponsored" title="Акции и спецпредложения · 28"/>
    <ProductGrid products={PRODS} pages={4}/>
  </div></div></>);}
