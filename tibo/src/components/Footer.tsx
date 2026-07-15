import { Link } from "react-router-dom";
import logoTibo from "@/assets/logoTransparent.png";

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center mb-6 md:mb-0">
            <img src={logoTibo} alt="TIBO SHOES" className="h-16 w-auto" />
          </div>
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8">
            <Link to="/delivery-payment" className="text-muted-foreground hover:text-foreground text-center md:text-left">
              Procédure de paiement
            </Link>
            <Link to="/return-policy" className="text-muted-foreground hover:text-foreground text-center md:text-left">
              Procédure de Retour
            </Link>
            <Link to="/privacy-policy" className="text-muted-foreground hover:text-foreground text-center md:text-left">
              Politique de vie privée
            </Link>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 TIBO SHOES. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;