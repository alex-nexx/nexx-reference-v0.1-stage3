import { redirect } from "next/navigation";
// ERP/POS теперь — шаг «Интеграции» (поиск по каталогу, мультивыбор, запрос новой).
export default function Page() {
  redirect("/onboarding/integrations");
}
