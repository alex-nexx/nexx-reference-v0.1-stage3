import { OnboardingProvider } from "@/components/chrome/OnboardingContext";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <OnboardingProvider>
      <div className="min-h-screen bg-paper">{children}</div>
    </OnboardingProvider>
  );
}
