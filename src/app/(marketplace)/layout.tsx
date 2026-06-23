import { Topbar } from "@/components/chrome/Topbar";
import { Footer } from "@/components/chrome/Footer";
import { ModeProvider } from "@/components/chrome/ModeContext";
import { CartProvider } from "@/components/chrome/CartContext";

export default function MarketplaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <ModeProvider>
      <CartProvider>
        <Topbar />
        {children}
        <Footer />
      </CartProvider>
    </ModeProvider>
  );
}
