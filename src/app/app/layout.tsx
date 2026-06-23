import { Topbar } from "@/components/chrome/Topbar";
import { Sidebar } from "@/components/chrome/Sidebar";
import { ModeProvider } from "@/components/chrome/ModeContext";
import { CartProvider } from "@/components/chrome/CartContext";
import { AppGuard } from "@/components/chrome/SessionContext";
import { WelcomeTour } from "@/components/chrome/DashboardOnboarding";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppGuard>
      <ModeProvider>
        <CartProvider>
          <WelcomeTour />
          <Topbar />
          <div className="flex">
            <Sidebar />
            <main className="min-w-0 flex-1">{children}</main>
          </div>
        </CartProvider>
      </ModeProvider>
    </AppGuard>
  );
}
