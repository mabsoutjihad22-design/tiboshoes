import { Navigation } from "@/components/Navigation";
import { Link } from "react-router-dom";
// RETIRER cette ligne:
// import logoTibo from "@/assets/LogoTiboTransparant.png";
import { Phone, Mail } from "lucide-react";

const DeliveryPayment = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-foreground mb-8">Politique de Livraison et de Paiement</h1>
        
        <div className="space-y-8">
          {/* Livraison Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Livraison</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Nous livrons nos produits sur tout le territoire marocain via des partenaires de transport fiables.
              </p>
              <p>
                Les délais de livraison varient entre 2 à 5 jours ouvrables selon votre ville et la disponibilité du produit.
              </p>
              <p>
                Les frais de livraison sont indiqués lors de la validation de votre commande. Dans certains cas, la livraison peut être offerte lors de promotions spéciales.
              </p>
              <p>
                Un membre de notre équipe vous contactera pour confirmer votre commande et convenir d'une date de livraison.
              </p>
            </div>
          </section>

          {/* Paiement Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Paiement</h2>
            <div className="space-y-3 text-foreground">
              <p>
                <strong>Mode de paiement unique :</strong> Paiement à la livraison (Cash on Delivery).
              </p>
              <p>
                Vous réglez le montant exact au livreur au moment de la réception de votre colis.
              </p>
              <p>
                Veuillez préparer le montant exact indiqué sur site web pour faciliter la transaction.
              </p>
              <p>
                Aucun paiement en ligne n'est requis au moment de la commande.
              </p>
            </div>
          </section>

          {/* Retards et Exceptions Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Retards et Exceptions</h2>
            <div className="space-y-3 text-foreground">
              <p>
                En cas de retard de livraison dû à des circonstances exceptionnelles (météo, force majeure, indisponibilité du produit), nous vous informerons immédiatement.
              </p>
              <p>
                Si le livreur ne parvient pas à vous joindre à l'adresse indiquée, une nouvelle tentative de livraison pourra être planifiée.
              </p>
            </div>
          </section>

          {/* Contact Section */}
          <section className="bg-primary/10 rounded-lg p-6 md:p-8 border border-primary/20">
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Contact</h2>
            <p className="text-foreground mb-4">
              Pour toute question sur votre livraison ou votre paiement, contactez notre service client :
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <span>+212-xxxxxxxx</span>
              </div>
              <div className="flex items-center gap-3 text-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <span>contact@tibo.ma</span>
              </div>
            </div>
          </section>
        </div>

        {/* Back to home link */}
        <div className="mt-8 text-center">
          <Link to="/" className="text-primary hover:underline">
            ← Retour à l'accueil
          </Link>
        </div>
      </div>

      
    </div>
  );
};

export default DeliveryPayment;
