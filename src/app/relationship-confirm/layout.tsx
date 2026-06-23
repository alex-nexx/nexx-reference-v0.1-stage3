import { AuthShell } from "@/components/chrome/AuthShell";

export default function RelConfirmLayout({ children }: { children: React.ReactNode }) {
  return <AuthShell>{children}</AuthShell>;
}
