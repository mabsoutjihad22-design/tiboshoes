import { Navigation } from "@/components/Navigation";
import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";
// SUPPRIMER TOUT import de logoTibo ici (double import + inutilisé)
import logoTibo from "@/assets/LogoTiboTransparant.png";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-foreground mb-8">Politique de Confidentialité</h1>
        
        <div className="space-y-8">
          {/* Introduction Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introduction</h2>
            <div className="space-y-3 text-foreground">
              <p>
                La présente Politique de Confidentialité explique comment nous collectons, utilisons et protégeons vos informations personnelles lorsque vous visitez notre site et passez une commande. En utilisant notre site, vous acceptez les pratiques décrites ci-dessous.
              </p>
            </div>
          </section>

          {/* Collecte des informations Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Collecte des informations</h2>
            <div className="space-y-3 text-foreground">
              <p>Nous pouvons collecter les informations suivantes :</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Nom et prénom</li>
                <li>Adresse de livraison</li>
                <li>Numéro de téléphone</li>
                <li>Adresse e-mail</li>
                <li>Informations relatives à votre commande</li>
              </ul>
            </div>
          </section>

          {/* Utilisation des informations Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Utilisation des informations</h2>
            <div className="space-y-3 text-foreground">
              <p>Vos données sont utilisées uniquement pour :</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Traiter et livrer vos commandes</li>
                <li>Vous contacter pour la confirmation et le suivi</li>
                <li>Vous informer de nos offres et promotions (si vous avez donné votre consentement)</li>
              </ul>
            </div>
          </section>

          {/* Protection des données Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Protection des données</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Nous mettons en place des mesures de sécurité techniques et organisationnelles pour protéger vos données contre l'accès non autorisé, la perte ou la divulgation.
              </p>
            </div>
          </section>

          {/* Partage des informations Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Partage des informations</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Nous ne vendons ni ne louons vos informations personnelles. Elles peuvent être partagées uniquement avec nos prestataires de livraison pour assurer la bonne exécution de votre commande.
              </p>
            </div>
          </section>

          {/* Conservation des données Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Conservation des données</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Vos données sont conservées uniquement pendant la durée nécessaire au traitement de vos commandes et au respect de nos obligations légales.
              </p>
            </div>
          </section>

          {/* Vos droits Section */}
          <section className="bg-muted rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-semibold text-foreground mb-4">7. Vos droits</h2>
            <div className="space-y-3 text-foreground">
              <p>
                Vous pouvez à tout moment demander l'accès, la modification ou la suppression de vos données personnelles en nous contactant.
              </p>
            </div>
          </section>

          {/* Contact Section */}
          <section className="bg-primary/10 rounded-lg p-6 md:p-8 border border-primary/20">
            <h2 className="text-2xl font-semibold text-foreground mb-4">8. Contact</h2>
            <p className="text-foreground mb-4">
              Pour toute question concernant cette politique ou le traitement de vos données personnelles :
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <span>+212 659841293</span>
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

export default PrivacyPolicy;
