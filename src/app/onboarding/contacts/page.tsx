import { redirect } from "next/navigation";
// Контакты представителя теперь на шаге «Профиль»; IBAN — для каждой компании после онбординга.
export default function Page() {
  redirect("/onboarding/profile");
}
