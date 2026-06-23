import { redirect } from "next/navigation";
// Авто-поиск данных компании теперь внутри шага «Компании» (общая кнопка «Найти автоматически»).
export default function Page() {
  redirect("/onboarding/companies");
}
