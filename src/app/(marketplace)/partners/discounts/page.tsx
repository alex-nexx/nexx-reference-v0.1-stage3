import { HintBar } from "@/components/chrome/ScreenNav";
import { SectionHeader } from "@/components/chrome/SectionHeader";
import { Placeholder } from "@/components/chrome/ScreenNav";
const TABS=[{label:"Главная",href:"/partners"},{label:"Скидки",href:"/partners/discounts",count:"14",dot:"partner" as const},{label:"Купоны",href:"/partners/coupons",count:"6",dot:"partner" as const},{label:"Бесплатный период",href:"/partners/trials",count:"4"},{label:"Избранное",href:"/partners/favorites"}];
export default function Page(){return(<>
  <HintBar ctx="Партнёры · Скидки" url="nexx.business/partners/discounts"/>
  <SectionHeader crumb="Партнёры" base="/partners" tabs={TABS} searchPlaceholder="Поиск…"/>
  <Placeholder title="Скидки" note="Раздел «Скидки». Тот же layout, контент по мокапу." />
</>);}
