import { redirect } from "next/navigation";
// Онбординг реструктурирован: выбор типа компании теперь внутри шага «Компании».
export default function Page() {
  redirect("/onboarding/companies");
}
