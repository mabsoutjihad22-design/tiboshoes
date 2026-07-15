import { useState, useRef, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { OrderForm } from "@/components/OrderForm";
import { Navigation } from "@/components/Navigation";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// Images provisoires (alias en cadet-*) pour ne pas casser le build.
// Remplacez ces chemins par vos fichiers:
//   "@/assets/cadet-top.jpg"
//   "@/assets/cadet-side.jpg"
//   "@/assets/cadet-quality.jpg"
//   "@/assets/cadet-pair.jpg"
//   "@/assets/cadet-angle.jpg"
//   "@/assets/cadet-variant.jpg"
import cadetTop from "@/assets/cadet-top.webp";
import cadetSide from "@/assets/cadet-side.webp";
import cadetQuality from "@/assets/cadet-quality.webp";
import cadetPair from "@/assets/cadet-pair.png";
import cadetAngle from "@/assets/cadet-angle.webp";
import cadetVariantThumb from "@/assets/cadet-variant.webp";

// Images NoirCadet (placeholders temporaires - remplacez par vos vraies images)
import cadetNoirAngle1 from "@/assets/cadet-noir-angle3.webp";
import cadetNoirAngle2 from "@/assets/cadet-noir-angle2.png";
import cadetNoirAngle3 from "@/assets/cadet-noir-angle1.webp";
import cadetNoirQuality from "@/assets/cadet-noir-quality.webp";
import cadetNoirVariant from "@/assets/cadet-noir-variant.webp";
import cadetQuality3 from "@/assets/cadet-quality3.webp";
import cadetNoirQuality4 from "@/assets/cadet-noir-quality4.webp";

function BootsCadet() {
  const [mainImage, setMainImage] = useState<string>(cadetVariantThumb);
  const [selectedColor, setSelectedColor] = useState<string>("Cadet Marron");
  const [selectedSize, setSelectedSize] = useState<string>("42");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const mainImageRef = useRef<HTMLDivElement>(null);

  // Deux variantes: Marron et Noir
  const colors = [
    {
      name: "Cadet Marron",
      value: "cadet-brown",
      image: cadetVariantThumb,
      thumbnail: cadetVariantThumb, // dernière photo représente la variante
      additionalImages: [
        // autres photos = angles
        cadetSide,
        cadetAngle,
        cadetPair,
      ],
      lifestyleImage: cadetPair, // si besoin, vous pouvez fournir une vraie lifestyle
      qualityImage: cadetQuality, // 3e photo affichée en section Qualité
      detailsImage: cadetSide,
    },
    {
      name: "NoirCadet",
      value: "cadet-noir",
      image: cadetNoirVariant,
      thumbnail: cadetNoirVariant, // 4ème image représente la variante
      additionalImages: [
        // autres photos = angles (1ère, 2ème, 5ème images)
        cadetNoirAngle1,
        cadetNoirAngle2,
        cadetNoirAngle3,
      ],
      lifestyleImage: cadetNoirAngle2, // 2ème image comme lifestyle
      qualityImage: cadetNoirQuality, // 3ème image pour section Qualité
      detailsImage: cadetNoirAngle1,
    },
  ];

  const sizes = ["39", "40", "41", "42", "43", "44"];

  // Mapping codes ↔︎ noms pour URL
  const variantCodeByName: Record<string, string> = {
    NoirCadet: "NoirCadet01",
    "Cadet Marron": "CadetMarron01",
  };

  const nameByVariantCode: Record<string, string> = {
    NoirCadet01: "NoirCadet",
    CadetMarron01: "Cadet Marron",
  };

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const code = url.searchParams.get("variante");
      if (code) {
        const targetName = nameByVariantCode[code];
        const targetColor = colors.find((c) => c.name === targetName);
        if (targetColor) {
          handleColorChange(targetColor);
        }
      }
    } catch {}
  }, []);

  const handleColorChange = (color: typeof colors[0]) => {
    setSelectedColor(color.name);
    setMainImage(color.thumbnail);
    // Met à jour l’URL pour partage
    try {
      const code = variantCodeByName[color.name];
      const url = new URL(window.location.href);
      if (code) {
        url.searchParams.set("variante", code);
      } else {
        url.searchParams.delete("variante");
      }
      window.history.replaceState({}, "", url.toString());
    } catch {}
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Avis (optionnel, structure conservée)
  const reviews: Record<string, Array<{ author: string; rating: number; comment: string }>> = {
    "Cadet Marron": [
      { author: "Nabil", rating: 5, comment: "Très confortables et élégantes." },
      { author: "Salma", rating: 4, comment: "Bonne qualité, taille fidèle." },
      { author: "Hicham", rating: 5, comment: "Excellent rapport qualité/prix." },
    ],
    NoirCadet: [
      { author: "Youssef", rating: 5, comment: "Style intemporel, parfait pour toutes occasions." },
      { author: "Aicha", rating: 5, comment: "Cuir de qualité exceptionnelle, très confortables." },
      { author: "Omar", rating: 4, comment: "Design élégant et finition impeccable." },
    ],
  };

  // Trouver la config de couleur sélectionnée
  const currentColor = colors.find((c) => c.name === selectedColor) ?? colors[0];

  return (
    <div>
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Galerie principale */}
          <div className="space-y-4 lg:space-y-0 lg:flex lg:items-start lg:gap-4">
            {/* Image principale */}
            <div ref={mainImageRef} className="relative w-full bg-muted rounded-lg overflow-hidden lg:flex-1 lg:order-2">
              <img
                src={mainImage}
                alt={`Bottes Tibo Cadet - ${selectedColor}`}
                className="w-full h-auto max-h-[60vh] object-contain bg-white"
              />
              <div className="absolute inset-0 flex items-center justify-between p-4 pointer-events-none lg:hidden">
                <button
                  onClick={() => {
                    const idx = currentColor.additionalImages.indexOf(mainImage);
                    const prev =
                      idx <= 0
                        ? currentColor.additionalImages[currentColor.additionalImages.length - 1]
                        : currentColor.additionalImages[idx - 1];
                    setMainImage(prev);
                  }}
                  className="bg-black/40 hover:bg-black/60 text-white p-2 rounded-full pointer-events-auto"
                >
                  <ChevronLeft />
                </button>
                <button
                  onClick={() => {
                    const idx = currentColor.additionalImages.indexOf(mainImage);
                    const next =
                      idx < 0 || idx === currentColor.additionalImages.length - 1
                        ? currentColor.additionalImages[0]
                        : currentColor.additionalImages[idx + 1];
                    setMainImage(next);
                  }}
                  className="bg-black/40 hover:bg-black/60 text-white p-2 rounded-full pointer-events-auto"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>

            {/* Miniatures: verticales à gauche sur laptop */}
            <div className="lg:w-24 lg:order-1 lg:self-start">
              <div className="grid grid-cols-4 gap-3 lg:grid-cols-1 lg:gap-2">
                {/* miniature de variante */}
                <button
                  onClick={() => setMainImage(currentColor.thumbnail)}
                  className={`flex-shrink-0 rounded-lg overflow-hidden border-2 ${
                    mainImage === currentColor.thumbnail ? "border-primary" : "border-border"
                  } bg-white w-16 h-16 md:w-20 md:h-20`}
                >
                  <img
                    src={currentColor.thumbnail}
                    alt="Variante Cadet"
                    className="w-full h-full object-contain"
                  />
                </button>

                {currentColor.additionalImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setMainImage(img)}
                    className={`flex-shrink-0 rounded-lg overflow-hidden border-2 ${
                      mainImage === img ? "border-primary" : "border-border"
                    } bg-white w-16 h-16 md:w-20 md:h-20`}
                  >
                    <img
                      src={img}
                      alt={`Cadet angle ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Détails produit */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Bottes Tibo Cadet</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(147 avis)</span>
              </div>

              {/* Prix (promo 390, ancien 550) */}
              <div className="flex items-end gap-3">
                <span className="line-through text-muted-foreground text-xl">550 Dh</span>
                <span className="text-3xl font-bold text-foreground">350 Dh</span>
                <Badge className="ml-2 bg-red-600 text-white">Promo</Badge>
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-2">Couleur</h3>
              <div className="flex items-center gap-2">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => handleColorChange(color)}
                    aria-label={color.name}
                    className={`overflow-hidden rounded-md border transition-colors ${
                      selectedColor === color.name ? "border-primary" : "border-border"
                    }`}
                  >
                    <img
                      src={color.thumbnail}
                      alt={color.name}
                      className="w-24 h-16 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium mb-2">Pointure</h3>
              <div className="grid grid-cols-6 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-3 border rounded-md text-center hover:border-primary transition-colors ${
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          
            {/* Formulaire de commande */}
            <div className="border-t pt-6">
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <button className="w-full bg-green-700 hover:bg-green-800 text-white py-6 text-lg font-medium rounded-md transition-colors">
                    Acheter maintenant
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-semibold text-center">
                      Finaliser votre commande
                    </DialogTitle>
                  </DialogHeader>
                  <div className="mt-4">
                    {/* Résumé du produit */}
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={colors.find(c => c.name === selectedColor)?.thumbnail} 
                          alt="Produit sélectionné"
                          className="w-16 h-16 object-cover rounded-md"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">Bottes Tibo Cadet</h4>
                          <p className="text-sm text-gray-600">Couleur: {selectedColor}</p>
                          <p className="text-sm text-gray-600">Taille: {selectedSize}</p>
                          <p className="text-lg font-semibold text-green-700">350 Dh</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Formulaire de commande */}
                    <OrderForm
                      selectedSize={selectedSize}
                      selectedColor={selectedColor}
                      productName="Bottes Tibo Cadet"
                      price="350 Dh"
                      variantCode={variantCodeByName[selectedColor]}
                      sheetsEndpoint="https://script.google.com/macros/s/AKfycbxVHEebYjT3NngLfTr9eZSNKXCBCexLBlGghsbC7E95yOhYn2VBp6CIX4RJgOcYkbnnAw/exec"
                      onOrderComplete={() => setIsModalOpen(false)}
                    />
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      {/* Sections: Caractéristiques + Livraison (même description) */}
      <div className="mt-8">
        <div className="hidden lg:grid lg:grid-cols-2 lg:gap-8 lg:bg-muted lg:rounded-lg lg:p-8">
          <div>
            <h4 className="font-medium mb-4">Caractéristiques</h4>
            {selectedColor === "Cadet Marron" ? (
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Cuir d’exception, travaillé avec soin pour révéler la noblesse naturelle.</li>
                <li>• Couture artisanale reconnue pour sa flexibilité et sa résistance dans le temps.</li>
                <li>• Intérieur entièrement doublé de cuir souple.</li>
                <li>• Lacets en coton ciré de qualité supérieure.</li>
                <li>• Confort prolongé à chaque pas, grâce à un amorti étudié pour alléger vos mouvements.</li>
                <li>• Semelles extérieures assurent la stabilité et la résistance pour un usage quotidien sans compromis.</li>
                <li>• Confection artisanale d’une intégrité rare.</li>
              </ul>
            ) : (
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Cuir de Haute Qualité</li>
                <li>• Doublure Isolante pour l'Hiver</li>
                <li>• Semelles Antidérapantes</li>
                <li>• Imperméable et Résistant</li>
                <li>• Lacets Renforcés</li>
                <li>• Design Intemporel</li>
              </ul>
            )}
          </div>

          <div>
            <h4 className="font-medium mb-4">Livraison et Retour</h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Livraison est gratuite partout au Maroc</li>
              <li>• Paiement à la livraison</li>
              <li>• Retour est gratuit mais doit être sur le champ après essayage</li>
            </ul>
          </div>
        </div>

        <div className="lg:hidden space-y-3">
          <div className="bg-muted rounded-lg">
            <button 
              className="w-full flex items-center justify-between p-4 text-left"
              onClick={() => {
                const content = document.getElementById('features-content');
                const icon = document.getElementById('features-icon');
                if (content && icon) {
                  content.classList.toggle('hidden');
                  icon.textContent = content.classList.contains('hidden') ? '+' : '−';
                }
              }}
            >
              <h4 className="font-medium">Caractéristiques</h4>
              <span id="features-icon" className="text-lg font-light">+</span>
            </button>
            <div id="features-content" className="hidden px-4 pb-4">
              {selectedColor === "Cadet Marron" ? (
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Cuir d’exception, travaillé avec soin pour révéler la noblesse naturelle.</li>
                  <li>• Couture artisanale reconnue pour sa flexibilité et sa résistance dans le temps.</li>
                  <li>• Intérieur entièrement doublé de cuir souple.</li>
                  <li>• Lacets en coton ciré de qualité supérieure.</li>
                  <li>• Confort prolongé à chaque pas, grâce à un amorti étudié pour alléger vos mouvements.</li>
                  <li>• Semelles extérieures assurent la stabilité et la résistance pour un usage quotidien sans compromis.</li>
                  <li>• Confection artisanale d’une intégrité rare.</li>
                </ul>
              ) : (
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Cuir de Haute Qualité</li>
                  <li>• Doublure Isolante pour l'Hiver</li>
                  <li>• Semelles Antidérapantes</li>
                  <li>• Imperméable et Résistant</li>
                  <li>• Lacets Renforcés</li>
                  <li>• Design Intemporel</li>
                </ul>
              )}
            </div>
          </div>

          <div className="bg-muted rounded-lg">
            <button 
              className="w-full flex items-center justify-between p-4 text-left"
              onClick={() => {
                const content = document.getElementById('shipping-content');
                const icon = document.getElementById('shipping-icon');
                if (content && icon) {
                  content.classList.toggle('hidden');
                  icon.textContent = content.classList.contains('hidden') ? '+' : '−';
                }
              }}
            >
              <h4 className="font-medium">Livraison et Retour</h4>
              <span id="shipping-icon" className="text-lg font-light">+</span>
            </button>
            <div id="shipping-content" className="hidden px-4 pb-4">
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Livraison est gratuite partout au Maroc</li>
                <li>• Paiement à la livraison</li>
                <li>• Retour est gratuit mais doit être sur le champ après essayage</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Section Qualité (3e photo) */}
      <div className="mt-16">
        <section className="hidden lg:block relative w-full lg:h-[560px] rounded-lg overflow-hidden">
          {/* Image mobile/tablette (masquée car section hidden sur <lg) */}
          <img
            src={currentColor.qualityImage}
            alt="Bottes Tibo Cadet - Qualité"
            className="block lg:hidden w-full h-full object-cover"
          />
          {/* Fond desktop */}
          <div
            className="hidden lg:block absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${currentColor.qualityImage})` }}
          />
          {/* Carte blanche uniquement desktop */}
          <div className="hidden lg:flex items-center justify-start h-full">
            <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-8 text-center max-w-md lg:ml-16 xl:ml-24">
              <h4 className="text-2xl font-semibold text-foreground mb-4">
                Bottes Cadet – Élégance. Confort. Durabilité.
              </h4>
              <p className="text-sm text-muted-foreground">
                Alliez style et assurance avec les bottes Cadet, le modèle incontournable pour les hommes qui aiment soigner leur allure.
                Avec leur design classique, elles se portent aussi bien avec un jean qu’un pantalon habillé.
              </p>
              <p className="text-sm text-muted-foreground mt-3">
                Conçues en cuir véritable de première qualité, les Cadet offrent une résistance exceptionnelle et un confort incomparable,
                même après des heures de marche.
              </p>
              <p className="text-sm text-muted-foreground mt-3">
                Polyvalentes, élégantes et robustes, elles vous accompagnent partout — du bureau à vos sorties du week-end.
                Quand le style compte, commencez votre look avec les Cadet.
              </p>
            </div>
          </div>
        </section>
      </div>
    
      {/* Mobile/Tablet: image au-dessus, carte en dessous */}
      <div className="grid gap-8 lg:hidden">
        <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden">
          <img
            src={currentColor.qualityImage}
            alt="Bottes Tibo Cadet - Qualité"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
          <h4 className="text-xl font-semibold text-foreground mb-2">
            Bottes Cadet – Élégance. Confort. Durabilité.
          </h4>
          <p className="text-sm text-muted-foreground">
            Alliez style et assurance avec les bottes Cadet, le modèle incontournable pour les hommes qui aiment soigner leur allure.
            Avec leur design classique, elles se portent aussi bien avec un jean qu’un pantalon habillé.
          </p>
          <p className="text-sm text-muted-foreground mt-3">
            Conçues en cuir véritable de première qualité, les Cadet offrent une résistance exceptionnelle et un confort incomparable,
            même après des heures de marche.
          </p>
          <p className="text-sm text-muted-foreground mt-3">
            Polyvalentes, élégantes et robustes, elles vous accompagnent partout — du bureau à vos sorties du week-end.
            Quand le style compte, commencez votre look avec les Cadet.
          </p>
        </div>
      </div>
    
      {/* Section qualité supplémentaire - Mobile/Tablet uniquement */}
      <div className="mt-16 lg:hidden">
        <div className="relative w-full aspect-square rounded-lg overflow-hidden">
          <img
            src={selectedColor === "Cadet Marron" ? cadetQuality3 : cadetNoirQuality4}
            alt={`Bottes Tibo Cadet ${selectedColor} - Détails qualité`}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Avis */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold mb-8">Avis Clients</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews[selectedColor]?.map((review, index) => (
            <div key={index} className="bg-muted p-6 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{review.comment}</p>
              <p className="mt-2 text-xs text-muted-foreground">— {review.author}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA secondaire */}
      <div className="mt-12 text-center">
        <Link
          to="/boots"
          className="inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          Voir la collection Boots Classic
        </Link>
      </div>
    </div>
  );
}

export default BootsCadet;
