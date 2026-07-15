import { useState, useEffect } from "react";
import { ChevronDown, ChevronRight, Menu, X, Search, ShoppingCart } from "lucide-react";
import logoTibo from "@/assets/LogoTiboTransparant.png";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";

export const Navigation = ({ offsetTop = "top-0" }: { offsetTop?: string }) => {
    const [isHommeOpen, setIsHommeOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileHommeOpen, setIsMobileHommeOpen] = useState(false);
    const [isMobileBootsOpen, setIsMobileBootsOpen] = useState(false);
    const [closeTimeout, setCloseTimeout] = useState<NodeJS.Timeout | null>(null);
    const { cartCount } = useCart();

    // État de scroll pour masquer la barre supérieure
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 0);
        handleScroll(); // initialise l'état selon la position actuelle
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Cache le menu Femme pour le moment
    const showFemme = false;
    return (
        <>
            {/* Animation CSS pour 2 flashes */}
            <style>
                {`
                @keyframes flashTwice {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.3; }
                }
                `}
            </style>

            <header className="border-b border-border bg-background z-50 fixed top-0 w-full md:sticky md:top-0">
                {/* Barre d'annonce globale */}
                <div
                    className="w-full bg-black text-white py-1 text-center"
                    style={{ animation: 'flashTwice 1.6s ease-in-out' }}
                >
                    Paiement à la livraison + Retour 100% gratuit !
                </div>
                {/* Desktop */}
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between py-4">
                        <nav className="hidden md:flex items-center space-x-8">
                            <Link to="/" className="text-muted-foreground hover:text-foreground">Home</Link>
                            <div
                                className="relative"
                                onMouseEnter={() => {
                                    if (closeTimeout) clearTimeout(closeTimeout);
                                    setIsHommeOpen(true);
                                }}
                                onMouseLeave={() => {
                                    // Augmente le délai pour éviter la fermeture trop rapide
                                    const timeout = setTimeout(() => setIsHommeOpen(false), 500);
                                    setCloseTimeout(timeout);
                                }}
                            >
                                <button className="text-muted-foreground hover:text-foreground flex items-center gap-1">
                                    Homme
                                    <ChevronDown className="w-4 h-4" />
                                </button>
                                {isHommeOpen && (
                                    <div className="absolute top-full left-0 pt-2 w-48 z-50">
                                        <div className="bg-background border border-border rounded-lg shadow-lg">
                                            <Link to="/sneakers" className="block px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors rounded-t-lg">Sneakers</Link>
                                            {/* Boots with nested submenu */}
                                            <div className="relative group">
                                                <div className="flex items-center justify-between px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
                                                    <span>Boots</span>
                                                    <ChevronRight className="w-4 h-4" />
                                                </div>
                                                <div
                                                    className="
                                                        absolute top-0 left-full w-56
                                                        bg-background border border-border rounded-lg shadow-lg
                                                        opacity-0 group-hover:opacity-100 hover:opacity-100
                                                        pointer-events-none group-hover:pointer-events-auto hover:pointer-events-auto
                                                    "
                                                >
                                                    <Link to="/boots" className="block px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors rounded-t-lg">Boots Captain</Link>
                                                    <Link to="/boots-cadet" className="block px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">Boots Cadet</Link>
                                                    <Link to="/wintip" className="block px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors rounded-b-lg">Boots Wintip</Link>
                                                </div>
                                            </div>
                                            {/* Removed old direct link to Bottes Cadets */}
                                        </div>
                                    </div>
                                )}
                            </div>
                            {showFemme && (
                                <a href="#" className="text-muted-foreground hover:text-foreground">Femme</a>
                            )}
                            <Link to="/about" className="text-muted-foreground hover:text-foreground">À propos</Link>
                        </nav>

                        {/* Bouton menu mobile */}
                        <button
                            className="md:hidden text-foreground p-2 hover:bg-muted rounded-md"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>

                        {/* Logo au centre */}
                        <div className="flex-1 flex items-center justify-center md:flex-none">
                            <Link to="/">
                                <img src={logoTibo} alt="TIBO SHOES" className="h-12 w-auto" />
                            </Link>
                        </div>

                        {/* Icônes à droite : panier visible mobile + desktop */}
                        <div className="flex items-center gap-2">
                            {/* Option: garder la loupe en icône simple sur mobile, input sur desktop */}
                            <button aria-label="Rechercher" className="p-2 rounded-md hover:bg-muted md:hidden">
                                <Search className="w-5 h-5 text-foreground" />
                            </button>
                            <div className="hidden md:block relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Rechercher"
                                    className="pl-9 pr-3 py-2 rounded-md border border-border bg-background text-foreground w-56"
                                />
                            </div>
                            <Link to="/cart" aria-label="Voir le panier" className="p-2 rounded-md hover:bg-muted relative inline-block">
                                <ShoppingCart className="w-5 h-5 text-foreground" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                                        {cartCount > 99 ? '99+' : cartCount}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>

                    {/* Menu déroulant */}
                    {isMobileMenuOpen && (
                        <nav className="py-4 border-t border-border bg-background">
                            <div className="space-y-2">
                                {/* Barre de recherche dans le menu */}
                                <div className="px-4 pb-2">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <input
                                            type="text"
                                            placeholder="Rechercher"
                                            className="w-full pl-9 pr-3 py-2 rounded-md border border-border bg-background text-foreground"
                                        />
                                    </div>
                                </div>
                                
                                <Link
                                    to="/"
                                    className="block px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Home
                                </Link>
                                <div>
                                    <button
                                        onClick={() => setIsMobileHommeOpen(!isMobileHommeOpen)}
                                        className="flex items-center justify-between w-full px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                    >
                                        <span>Homme</span>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${isMobileHommeOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {isMobileHommeOpen && (
                                        <div className="bg-muted/50">
                                            <Link
                                                to="/sneakers"
                                                className="block px-8 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                Sneakers
                                            </Link>
                                            {/* Boots toggle with nested items */}
                                            <button
                                                onClick={() => setIsMobileBootsOpen(!isMobileBootsOpen)}
                                                className="flex items-center justify-between w-full px-8 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                            >
                                                <span>Boots</span>
                                                <ChevronDown className={`w-4 h-4 transition-transform ${isMobileBootsOpen ? 'rotate-180' : ''}`} />
                                            </button>
                                            {isMobileBootsOpen && (
                                                <div className="bg-muted/50">
                                                    <Link
                                                        to="/boots"
                                                        className="block px-12 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                    >
                                                        Boots Captain
                                                    </Link>
                                                    <Link
                                                        to="/boots-cadet"
                                                        className="block px-12 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                    >
                                                        Boots Cadet
                                                    </Link>
                                                    <Link
                                                        to="/wintip"
                                                        className="block px-12 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                    >
                                                        Boots Wintip
                                                    </Link>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                                {showFemme && (
                                    <a
                                        href="#"
                                        className="block px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                    >
                                        Femme
                                    </a>
                                )}
                                <Link
                                    to="/about"
                                    className="block px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    À propos
                                </Link>
                            </div>
                        </nav>
                    )}
                </div>
            </header>
            {/* Spacer ajusté pour header fixed */}
            <div className="h-[72px] md:hidden" />
        </>
    );
};
