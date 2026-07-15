import { Navigation } from "@/components/Navigation";
import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";

const ReturnPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-foreground mb-8">Politique de Retour et de Remboursement</h1>
        
        <div className="space-y-8">
          {/* Délai de retour Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Délai de retour</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Votre confort est notre priorité. Si la pointure ne correspond pas, retournez simplement vos chaussures juste après essayage. Au-delà de ce délai, nous ne pourrons pas garantir le retour.
              </p>
            </div>
          </section>

          {/* Conditions de retour Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Conditions de retour</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Les chaussures doivent être neufs, non utilisés et dans leur emballage d'origine.
              </p>
              <p>
                Les articles endommagés, salis ou incomplets ne seront pas acceptés.
              </p>
              <p>
                Les retours ne sont pas acceptés pour les produits personnalisés ou sur mesure.
              </p>
            </div>
          </section>

          {/* Procédure de retour Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Procédure de retour</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Contactez notre service client par téléphone ou e-mail en indiquant votre numéro de commande et la raison du retour.
              </p>
              <p>
                Notre équipe vous expliquera la marche à suivre et l'adresse de retour.
              </p>
              <p>
                Les frais de retour sont à la charge du client, sauf si le produit est défectueux ou non conforme à la commande.
              </p>
            </div>
          </section>

          {/* Remboursement Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Remboursement</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Après réception et inspection de l'article retourné, le remboursement sera effectué dans un délai de 7 à 10 jours ouvrables.
              </p>
              <p>
                Le remboursement se fera en espèces ou par virement bancaire.
              </p>
            </div>
          </section>

          {/* Produits défectueux Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Produits défectueux ou non conformes</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Si vous recevez un produit défectueux ou incorrect, nous prendrons en charge les frais de retour et vous proposerons un échange ou un remboursement complet.
              </p>
            </div>
          </section>

          {/* Contact Section */}
          <section className="bg-primary/10 rounded-lg p-6 md:p-8 border border-primary/20">
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Contact</h2>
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

export default ReturnPolicy;
