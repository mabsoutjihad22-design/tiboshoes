// Import fixes + CapiTracker dedup
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import Index from "./pages/Index";
import Sneakers from "./pages/Sneakers";
import Boots from "./pages/Boots";
import DeliveryPayment from "./pages/DeliveryPayment";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ReturnPolicy from "./pages/ReturnPolicy";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Layout from "@/components/Layout";
import { CartProvider } from "@/contexts/CartContext";
import BootsCadet from "./pages/BootsCadet";
import Wintip from "./pages/Wintip";
import { AdminToolbar } from './components/admin/AdminToolbar';

const queryClient = new QueryClient();

// Tracker CAPI pour PageView
function CapiTracker() {
  const location = useLocation();
  const firstRunRef = useRef(true);

  // Nouveau: mémorise le dernier chemin et un TTL anti-doublon
  const prevPathRef = useRef<string | null>(null);
  const lastPvTsRef = useRef(0);

  useEffect(() => {
    const eventId =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`;

    const currentPath = location.pathname;
    const prevPath = prevPathRef.current;

    if (prevPath === null) {
      prevPathRef.current = currentPath;
      return;
    }
    if (prevPath === currentPath) {
      return;
    }
    if (Date.now() - lastPvTsRef.current < 800) {
      return;
    }

    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'PageView', {}, { eventID: eventId });
    }

    try {
      const url = typeof window !== 'undefined' ? window.location.href : '';
      const fbclid = new URL(url).searchParams.get('fbclid');
      const hasFbc = typeof document !== 'undefined'
        ? document.cookie.includes('_fbc=')
        : false;
      if (fbclid && !hasFbc) {
        const creationMs = Date.now();
        const newFbc = `fb.1.${creationMs}.${fbclid}`;
        const secureAttr = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; secure' : '';
        document.cookie = `_fbc=${newFbc}; path=/; max-age=7776000; samesite=lax${secureAttr}`;
      }
    } catch {}

    prevPathRef.current = currentPath;
    lastPvTsRef.current = Date.now();
  }, [location.pathname]);
  return null;
}

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <CartProvider>
                    <Toaster />
                    <Sonner />
                    <BrowserRouter>
                        {/* Barre d’outils Admin visible partout */}
                        <AdminToolbar />
                        {/* Tracker CAPI */}
                        <CapiTracker />
                        <Routes>
                            <Route element={<Layout />}>
                                <Route path="/" element={<Index />} />
                                <Route path="/sneakers" element={<Sneakers />} />
                                <Route path="/boots" element={<Boots />} />
                                <Route path="/boots-cadet" element={<BootsCadet />} />
                                <Route path="/wintip" element={<Wintip />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/delivery-payment" element={<DeliveryPayment />} />
                                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                                <Route path="/return-policy" element={<ReturnPolicy />} />
                                <Route path="/about" element={<About />} />
                            </Route>
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </BrowserRouter>
                </CartProvider>
            </TooltipProvider>
        </QueryClientProvider>
    );
}

export default App;
