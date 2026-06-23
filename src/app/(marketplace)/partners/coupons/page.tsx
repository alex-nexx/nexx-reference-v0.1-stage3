import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { Placeholder } from "@/components/chrome/ScreenNav";
const TABS=[{label:"Главная",href:"/partners"},{label:"Скидки",href:"/partners/discounts",count:"14",dot:"partner" as const},{label:"Купоны",href:"/partners/coupons",count:"6",dot:"partner" as const},{label:"Бесплатный период",href:"/partners/trials",count:"4"},{label:"Избранное",href:"/partners/favorites"}];
export default function Page(){return(<>
  <HintBar ctx="Партнёры · Купоны" url="nexx.business/partners/coupons"/>
  <SectionHeader crumb="Партнёры" base="/partners" tabs={TABS} searchPlaceholder="Поиск…"/>
  <Placeholder title="Купоны" note="Раздел «Купоны». Тот же layout, контент по мокапу." />
</>);}
