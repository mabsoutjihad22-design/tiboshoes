import { useState, useRef, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { OrderForm } from "@/components/OrderForm";
import { Navigation } from "@/components/Navigation";
import { Link } from "react-router-dom";
// RETIRER cette ligne:
// import logoTibo from "@/assets/LogoTiboTransparant.png";
import sneakerGrey from "@/assets/sneaker-grey.jpg";
import sneakerBlack from "@/assets/sneaker-black.png";
import sneakerWhite from "@/assets/sneaker-white.jpg";
import sneakerGreySide from "@/assets/sneaker-grey-side.jpg";
import sneakerGreyBack from "@/assets/sneaker-grey-back.jpg";
import sneakerBlackSide from "@/assets/sneaker-black-details.png";
import sneakerBlackBack from "@/assets/sneaker-black-back.jpg";
import sneakerWhiteSide from "@/assets/sneaker-white-side.jpg";
import sneakerWhiteBack from "@/assets/sneaker-white-back.jpg";
import lifestyleGreyFeet from "@/assets/lifestyle-grey-feet.jpg";
import lifestyleBlackFeet from "@/assets/lifestyle-black-feet.jpg";
import lifestyleWhiteFeet from "@/assets/lifestyle-white-feet.jpg";
import lifestyleBrownFeet from "@/assets/lifestyle-brown-feet.jpg";
import sneakerGreyQuality from "@/assets/sneaker-grey-quality.jpg";
import sneakerBlackQuality from "@/assets/sneaker-black-quality.jpg";
import sneakerWhiteQuality from "@/assets/sneaker-white-quality.jpg";
import sneakerGreyDetails from "@/assets/sneaker-grey-details.jpg";
import sneakerGreyLifestyle from "@/assets/sneaker-grey-lifestyle.jpg";
import sneakerGreyLifestyle2 from "@/assets/sneaker-grey-lifestyle2.jpg";
import sneakerBlackDetails from "@/assets/sneaker-black-details.png";
import sneakerBlackLifestyle from "@/assets/sneaker-black-lifestyle.jpg";
import sneakerBlackLifestyle2 from "@/assets/sneaker-black-lifestyle2.jpg";
import sneakerWhiteDetails from "@/assets/sneaker-white-details.jpg";
import sneakerBrown from "@/assets/sneaker-brown.png";
import sneakerBrownSide from "@/assets/sneaker-brown-side.png";
import sneakerBrownBack from "@/assets/sneaker-brown-back-removebg-preview.png";
import sneakerBrownQuality from "@/assets/sneaker-brown-quality-new.jpg";
import sneakerBrownLifestyle from "@/assets/sneaker-brown-lifestyle.jpg";
import sneakerNoirMain from "@/assets/sneaker-noir-main.png";
import sneakerNoirAngle1 from "@/assets/sneaker-noir-angle1.png";
import sneakerNoirAngle2 from "@/assets/sneaker-noir-angle2.png";
import sneakerNoirAngle3 from "@/assets/sneaker-noir-angle3.webp";
import sneakerNoirLifestyle from "@/assets/sneaker-noir-lifestyle.webp";
import sneakerNoirQuality from "@/assets/sneaker-noir-quality.webp";

const Sneakers = () => {
  const [selectedColor, setSelectedColor] = useState("Marron Foncé");
  const [selectedSize, setSelectedSize] = useState("39");
  const [mainImage, setMainImage] = useState(sneakerGrey);
  const [additionalImages, setAdditionalImages] = useState([sneakerGreySide, sneakerGreyBack, sneakerGreyLifestyle, sneakerGreyLifestyle2]);
  const [lifestyleImage, setLifestyleImage] = useState(lifestyleGreyFeet);
  const [qualityImage, setQualityImage] = useState(sneakerGreyQuality);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [detailsImage, setDetailsImage] = useState(sneakerGreyDetails);
  const [variantSelected, setVariantSelected] = useState(false);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  

  const reviews = {
    "Marron Foncé": [
      { name: "Tawfiq B.", rating: 5, comment: "Parfaites ! Très confortables et stylées. Je recommande vivement.", date: "Il y a 2 jours" },
      { name: "Rachid M.", rating: 5, comment: "Qualité exceptionnelle. Elles taillent parfaitement.", date: "Il y a 1 semaine" },
      { name: "Karim A.", rating: 4, comment: "Très belles sneakers, livraison rapide. Un petit bémol sur la couleur qui est un peu plus foncée que prévu.", date: "Il y a 2 semaines" }
    ],
    "Blanc": [
      { name: "Nourdinne H.", rating: 5, comment: "Excellentes chaussures, très élégantes. Parfaites pour toutes les occasions.", date: "Il y a 3 jours" },
      { name: "Yassine K.", rating: 5, comment: "Je les porte tous les jours ! Confort inégalé et style au top.", date: "Il y a 5 jours" },
      { name: "Hamid S.", rating: 5, comment: "Rapport qualité-prix imbattable. Je vais en commander une autre paire !", date: "Il y a 1 semaine" }
    ],
    "Noir": [
      { name: "Fouad R.", rating: 5, comment: "Magnifiques ! Elles se marient avec tout. Très satisfaite de mon achat.", date: "Il y a 1 jour" },
      { name: "Tawfiq L.", rating: 4, comment: "Belles sneakers blanches, attention à bien les entretenir. Sinon parfaites !", date: "Il y a 4 jours" },
      { name: "Rachid Z.", rating: 5, comment: "Exactement ce que je cherchais. Design parfait et très confortables.", date: "Il y a 1 semaine" }
    ],
    "Marron": [
      { name: "Karim B.", rating: 5, comment: "Couleur magnifique ! Le cuir est d'une qualité exceptionnelle. Très élégantes.", date: "Il y a 3 jours" },
      { name: "Hamid T.", rating: 5, comment: "Parfaites pour le bureau et le weekend. Très polyvalentes et confortables.", date: "Il y a 1 semaine" },
      { name: "Yassine R.", rating: 4, comment: "Belle couleur caramel, très classe. Juste un peu rigides au début mais ça s'assouplit.", date: "Il y a 2 semaines" }
    ]
  };

  const colors = [
    { 
      name: "Marron Foncé", 
      value: "dark-brown", 
      image: sneakerGrey, 
      thumbnail: sneakerGrey,
      additionalImages: [sneakerGreySide, sneakerGreyBack, sneakerGreyLifestyle, sneakerGreyLifestyle2],
      lifestyleImage: lifestyleGreyFeet,
      qualityImage: sneakerGreyQuality,
      detailsImage: sneakerGreyDetails
    },
    { 
      name: "Blanc", 
      value: "white", 
      image: sneakerBlack, 
      thumbnail: sneakerBlack,
      additionalImages: [sneakerBlackSide, sneakerBlackBack, sneakerBlackLifestyle, sneakerBlackLifestyle2],
      lifestyleImage: lifestyleBlackFeet,
      qualityImage: sneakerBlackQuality,
      detailsImage: sneakerBlackDetails
    },
    { 
      name: "Noir", 
      value: "black", 
      image: sneakerNoirMain, 
      thumbnail: sneakerNoirMain,
      additionalImages: [sneakerNoirAngle1, sneakerNoirAngle2, sneakerNoirAngle3, sneakerNoirLifestyle],
      lifestyleImage: sneakerNoirLifestyle,
      qualityImage: sneakerNoirQuality,
      detailsImage: sneakerNoirAngle2
    },
    { 
      name: "Marron", 
      value: "brown", 
      image: sneakerBrown, 
      thumbnail: sneakerBrown,
      additionalImages: [sneakerBrownSide, sneakerBrownBack, sneakerBrownLifestyle],
      lifestyleImage: lifestyleBrownFeet,
      qualityImage: sneakerBrownQuality,
      detailsImage: sneakerBrownBack
    },
  ];

  const sizes = ["40", "41", "42", "43", "44"];

  // SUPPRIMÉ: `function Sneakers() {`
  // Place les handlers directement dans le composant existant
  
  const variantCodeByName: Record<string, string> = {
    "Marron Foncé": "SneakerDarkBrown01",
    "Blanc": "SneakerWhite01",
    "Noir": "SneakerBlack01",
    "Marron": "SneakerBrown01",
  };

  const nameByVariantCode: Record<string, string> = {
    SneakerDarkBrown01: "Marron Foncé",
    SneakerWhite01: "Blanc",
    SneakerBlack01: "Noir",
    SneakerBrown01: "Marron",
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
    setMainImage(color.image);
    setAdditionalImages(color.additionalImages);
    setLifestyleImage(color.lifestyleImage);
    setQualityImage(color.qualityImage);
    setDetailsImage(color.detailsImage);
    setVariantSelected(true);

    // Met à jour ?variante pour partage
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
  
  const scrollThumbnails = (direction: 'left' | 'right') => {
    if (!thumbnailsRef.current) return;
    const firstItem = thumbnailsRef.current.querySelector('button');
    const itemSize = firstItem ? (firstItem as HTMLButtonElement).clientWidth : 64; // w-16 ou w-20
    const gap = parseInt(getComputedStyle(thumbnailsRef.current).gap || '8', 10) || 8; // gap-2 ou gap-4
    const scrollAmount = itemSize + gap; // 1 vignette à la fois
    
    // Détecter si on est en mode laptop (vertical) ou mobile/tablette (horizontal)
    const isLaptop = window.innerWidth >= 1024; // lg breakpoint
    
    if (isLaptop) {
      // Défilement vertical sur laptop
      thumbnailsRef.current.scrollBy({
        top: direction === 'left' ? -scrollAmount : scrollAmount, // 'left' = haut, 'right' = bas
        behavior: 'smooth',
      });
    } else {
      // Défilement horizontal sur mobile/tablette
      thumbnailsRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };
  
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />

      {/* Main content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4 lg:space-y-0 lg:flex lg:items-start lg:gap-4">
            {/* Image principale: réduite pour laisser l'espace aux miniatures */}
            <div className="w-full bg-gray-50 rounded-lg overflow-hidden lg:flex-1 lg:order-2">
              <img 
                src={mainImage} 
                alt="Sneaker Premier Low Top"
                className="w-full h-auto max-h-[55vh] object-contain bg-white"
              />
            </div>
            
            {/* Miniatures: verticales à gauche sur laptop, carrousel horizontal sur mobile */}
            <div className="relative overflow-hidden lg:overflow-visible lg:w-24 lg:order-1 lg:self-start">
              {additionalImages.length > 4 && (
                <>
                  {/* Flèches horizontales pour mobile/tablette */}
                  <button
                    onClick={() => scrollThumbnails('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white border border-border rounded-full p-1 shadow-md lg:hidden"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => scrollThumbnails('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white border border-border rounded-full p-1 shadow-md lg:hidden"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  
                  {/* Flèches verticales pour laptop */}
                  <button
                    onClick={() => scrollThumbnails('left')}
                    className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 -translate-y-2 z-10 bg-white/80 hover:bg-white border border-border rounded-full p-1 shadow-md"
                  >
                    <ChevronLeft className="w-4 h-4 rotate-90" />
                  </button>
                  <button
                    onClick={() => scrollThumbnails('right')}
                    className="hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-2 z-10 bg-white/80 hover:bg-white border border-border rounded-full p-1 shadow-md"
                  >
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </button>
                </>
              )}
              <div 
                ref={thumbnailsRef}
                className="flex gap-2 md:gap-4 overflow-x-auto scrollbar-hide md:overflow-visible w-full max-w-[280px] md:max-w-none mx-auto lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:w-24 lg:max-h-[55vh] lg:mx-0"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {additionalImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setMainImage(image)}
                    className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 border-border hover:border-primary transition-colors bg-white"
                  >
                    <img 
                      src={image} 
                      alt={`Sneaker angle ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Sneakers classics</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(524 avis)</span>
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">375 Dh</div>
            </div>

            <div>
              <Badge 
                variant="outline" 
                className={`mb-4 ${variantSelected ? 'hidden md:block' : 'block'}`}
              >
                COLLECTION CLASSIQUE
              </Badge>
              <p className="text-foreground">Couleur: {selectedColor}</p>
            </div>

            {/* Color Selection with thumbnails */}
            <div>
              
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => handleColorChange(color)}
                    className="w-16 h-16 rounded-lg overflow-hidden border-2 transition-all hover:scale-105"
                    style={{ 
                      borderColor: selectedColor === color.name ? "hsl(var(--primary))" : "hsl(var(--border))",
                      borderWidth: selectedColor === color.name ? "3px" : "2px"
                    }}
                  >
                    <img 
                      src={color.thumbnail} 
                      alt={`Sneaker ${color.name}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium">Taille</h3>
                
              </div>
              <div className="grid grid-cols-6 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setVariantSelected(true);
                    }}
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

            {/* Order Form */}
            <div className="border-t pt-6">
              {!showOrderForm ? (
                <button
                  className="w-full bg-green-700 hover:bg-green-800 text-white py-6 text-lg font-medium rounded-md transition-colors"
                  onClick={() => setShowOrderForm(true)}
                >
                  Acheter maintenant
                </button>
              ) : (
                <>
                  <h3 className="text-lg font-semibold mb-4">Informations de commande</h3>
                  <OrderForm
                    selectedSize={selectedSize}
                    selectedColor={selectedColor}
                    productName="Sneakers classics"
                    price="375 Dh"
                    variantCode={variantCodeByName[selectedColor]}
                    sheetsEndpoint="https://script.google.com/macros/s/AKfycbxVHEebYjT3NngLfTr9eZSNKXCBCexLBlGghsbC7E95yOhYn2VBp6CIX4RJgOcYkbnnAw/exec"
                  />
                </>
              )}
            </div>
            
          </div>
        </div>
        
        {/* Product Features & Shipping Info */}
        <div className="mt-8">
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-8 lg:bg-muted lg:rounded-lg lg:p-8">
            <div>
              <h4 className="font-medium mb-4">Caractéristiques</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Cuir Pleine Fleur Supérieur</li>
                <li>• Doublure Intérieure en Cuir Souple</li>
                <li>• Semelles Absorbant les Chocs</li>
                <li>• Semelles Extérieures en Caoutchouc Double Densité</li>
                <li>• Lacets en Polyester Longue Durée</li>
                <li>• Fabriqué avec Intégrité</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">Livraison et Retour</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Livraison est gratuite partout au Maroc</li>
                <li>• Paiement à la livraison</li>
                <li>• Retour est gratuit mais doit être sur le champ après essayage de chaussure</li>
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
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Cuir Pleine Fleur Supérieur</li>
                  <li>• Doublure Intérieure en Cuir Souple</li>
                  <li>• Semelles Absorbant les Chocs</li>
                  <li>• Semelles Extérieures en Caoutchouc Double Densité</li>
                  <li>• Lacets en Polyester Longue Durée</li>
                  <li>• Fabriqué avec Intégrité</li>
                </ul>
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
                  <li>• Retour est gratuit mais doit être sur le champ après essayage de chaussure</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        
        {/* Lifestyle Section */}
        <div className="mt-16">
          <div className="relative overflow-hidden rounded-2xl">
            <img 
              src={lifestyleImage} 
              alt={`Sneakers ${selectedColor} - lifestyle focus sur les pieds`}
              className="w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-4xl font-bold mb-4">Style & Confort</h2>
                <p className="text-xl">La sneaker parfaite pour chaque occasion</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Quality Section */}
        <div className="mt-16 bg-muted py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <img 
                  src={qualityImage} 
                  alt={`Sneaker ${selectedColor} - Qualité supérieure`}
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-foreground">Qualité Supérieure. Prix Honnêtes.</h2>
                <p className="text-foreground leading-relaxed">
                  Nos produits sont fabriqués à la main aux côtés de produits similaires d'autres 
                  marques qui font payer aux clients 2 à 3 fois plus. Nous ne faisons aucun compromis 
                  en termes de matériaux de qualité, de fabrication ou d'éthique commerciale, et nous 
                  fixons le prix de nos produits honnêtement année après année. Nous croyons simplement que 
                  offrir aux clients une grande valeur est le fondement du succès commercial à long terme 
                  et c'est la bonne chose à faire.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground text-xs">✓</span>
                    </div>
                    <span className="text-foreground">Pas de remises ou de codes promo</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground text-xs">✓</span>
                    </div>
                    <span className="text-foreground">Pas de soldes de vacances</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-primary-foreground text-xs">✓</span>
                    </div>
                    <span className="text-foreground">Meilleur prix offert toute l'année</span>
                  </div>
                </div>
                <button className="text-primary hover:underline font-medium">
                  En savoir plus
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Details Section */}
        <div className="mt-16 hidden md:block">
          <div className="container mx-auto px-4">
            <div className="bg-[#f8f8f8] rounded-2xl p-10">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-foreground mb-4">Les Détails</h2>
              </div>
              <div className="relative mx-auto flex justify-center items-center min-h-[450px]">
                <img 
                  src={selectedColor === "Marron" ? sneakerBrownBack : detailsImage} 
                  alt={`Sneaker ${selectedColor} - Détails`}
                  className={`relative ${
                    selectedColor === "Noir" 
                      ? "-translate-y-7 md:-translate-y-16"   // léger décalage vers le haut pour Noir
                      : "-translate-y-2 md:-translate-y-3"   // centrage standard pour autres variantes
                  } max-w-lg h-auto object-contain bg-transparent mix-blend-multiply`}
                />
                {/* Detail callouts with dotted lines */}
                <div className="absolute top-16 left-16">
                  <div className="bg-background border border-border rounded-lg p-4 shadow-lg max-w-xs">
                    <div className="text-sm font-medium text-foreground">Doublure Intérieure en Cuir Souple</div>
                    <div className="text-xs text-muted-foreground mt-1">assure le toucher le plus doux</div>
                  </div>
                  <svg className="absolute top-full left-1/2 transform -translate-x-1/2" width="100" height="80">
                    <line x1="0" y1="0" x2="70" y2="60" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" className="text-border" />
                    <circle cx="70" cy="60" r="3" fill="currentColor" className="text-primary" />
                  </svg>
                </div>
                
                <div className="absolute top-12 right-20">
                  <div className="bg-background border border-border rounded-lg p-4 shadow-lg max-w-xs">
                    <div className="text-sm font-medium text-foreground">Lacets en Polyester Longue Durée</div>
                    <div className="text-xs text-muted-foreground mt-1">ajoutent un look propre et sophistiqué</div>
                  </div>
                  <svg className="absolute top-full right-1/2 transform translate-x-1/2" width="120" height="100">
                    <line x1="60" y1="0" x2="10" y2="80" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" className="text-border" />
                    <circle cx="10" cy="80" r="3" fill="currentColor" className="text-primary" />
                  </svg>
                </div>
                
                <div className="absolute top-1/2 left-8 transform -translate-y-1/2">
                  <div className="bg-background border border-border rounded-lg p-4 shadow-lg max-w-xs">
                    <div className="text-sm font-medium text-foreground">Cuir Pleine Fleur Supérieur</div>
                    <div className="text-xs text-muted-foreground mt-1">offre une finition magnifique qui ne fait que s'améliorer avec l'âge</div>
                  </div>
                  <svg className="absolute top-1/2 left-full transform -translate-y-1/2" width="80" height="20">
                    <line x1="0" y1="10" x2="60" y2="10" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" className="text-border" />
                    <circle cx="60" cy="10" r="3" fill="currentColor" className="text-primary" />
                  </svg>
                </div>
                
                <div className="absolute top-1/2 right-8 transform -translate-y-1/2">
                  <div className="bg-background border border-border rounded-lg p-4 shadow-lg max-w-xs">
                    <div className="text-sm font-medium text-foreground">Semelles Absorbant les Chocs</div>
                    <div className="text-xs text-muted-foreground mt-1">offrent des performances à fort impact et un confort tout au long de la journée</div>
                  </div>
                  <svg className="absolute top-1/2 right-full transform -translate-y-1/2" width="80" height="20">
                    <line x1="80" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" className="text-border" />
                    <circle cx="20" cy="10" r="3" fill="currentColor" className="text-primary" />
                  </svg>
                </div>
                
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
                  <svg className="absolute bottom-full left-1/2 transform -translate-x-1/2" width="100" height="80">
                    <line x1="50" y1="80" x2="50" y2="20" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" className="text-border" />
                    <circle cx="50" cy="20" r="3" fill="currentColor" className="text-primary" />
                  </svg>
                  <div className="bg-background border border-border rounded-lg p-4 shadow-lg max-w-xs">
                    <div className="text-sm font-medium text-foreground">Semelles Extérieures en Caoutchouc Double Densité</div>
                    <div className="text-xs text-muted-foreground mt-1">offrent un confort et une traction supplémentaires</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Reviews Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8">Avis Clients</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews[selectedColor as keyof typeof reviews]?.map((review, index) => (
              <div key={index} className="bg-muted p-6 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">{review.date}</span>
                </div>
                <p className="text-foreground mb-2">{review.comment}</p>
                <p className="text-sm font-medium text-muted-foreground">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      
    </div>
  );
};
export default Sneakers;
