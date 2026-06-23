import { redirect } from "next/navigation";

// Регистрация унифицирована в anon-слое (/auth/register). Онбординг начинается
// после verify email — с создания компании (/onboarding/type).
export default function Page() {
  redirect("/auth/register");
}
