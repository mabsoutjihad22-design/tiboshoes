import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import { useEffect } from "react";
import { Phone } from "lucide-react";

function Layout() {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, [location.pathname]);

    return (
        <div className="min-h-screen bg-background">
            <Outlet />
            {/* Bouton WhatsApp flottant */}
            <a
                href="https://wa.me/212661219104"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discuter sur WhatsApp"
                title="Discuter sur WhatsApp"
                className="fixed bottom-4 right-4 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-3 shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            >
                <Phone className="w-6 h-6" />
                <span className="sr-only">WhatsApp</span>
            </a>
            <Footer />
        </div>
    );
};

export default Layout;