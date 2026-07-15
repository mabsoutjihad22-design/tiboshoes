import { useState, useRef, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { OrderForm } from "@/components/OrderForm";
import { Navigation } from "@/components/Navigation";
import bootBrownMain from "@/assets/boot-brown-main.jpg";
import bootBrownAngle1 from "@/assets/boot-brown-angle1.jpg";
import bootBrownAngle2 from "@/assets/boot-brown-angle2.jpg";
import bootBrownAngle3 from "@/assets/boot-brown-angle3.jpg";
import bootBrownAngle4 from "@/assets/boot-brown-angle4.jpg";
import bootBrownQuality from "@/assets/boot-brown-quality.jpg";
import bootBrownLifestyle from "@/assets/boot-brown-lifestyle.jpg";
import bootBrownLifestyle2 from "@/assets/boot-brown-lifestyle2.jpg";
import bootBrownDetails from "@/assets/boot-brown-details-new.png";
import bootBlackMain from "@/assets/boot-black-main.jpg";
import bootBlackAngle1 from "@/assets/boot-black-angle1.jpg";
import bootBlackAngle2 from "@/assets/boot-black-angle2.jpg";
import bootBlackAngle3 from "@/assets/boot-black-angle3.jpg";
import bootBlackQuality from "@/assets/boot-black-quality.jpg";
import bootBlackLifestyle from "@/assets/boot-black-lifestyle.jpg";
import bootBlackDetails from "@/assets/boot-black-details.png";
import ayoubMain from "@/assets/VarianteAyoub.png";
import ayoubMain2 from "@/assets/VarianteAyoub2.png";
import ayoubAngle1 from "@/assets/VarianteAyoub-angle1.png.png";
import ayoubAngle2 from "@/assets/VarianteAyoub-angle2.png";
import ayoubAngle3 from "@/assets/VarianteAyoub-angle3.png";
import ayoubQuality from "@/assets/VarianteAyoub-Quality2.png";
import ayoubDetails from "@/assets/VarianteAyoub-details.png";
import detailsAyoubAngle from "@/assets/DetailsAyoubAngle.png";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { EditableBox } from '../components/admin/EditableBox';
import { getProductStock, createOrder } from '@/lib/api';

function Boots(): import("react/jsx-runtime").JSX.Element {
  const [selectedColor, setSelectedColor] = useState("Maron foncé");
  const [selectedSize, setSelectedSize] = useState("39");
  const [mainImage, setMainImage] = useState(bootBrownMain);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [additionalImages, setAdditionalImages] = useState<string[]>([
    bootBrownAngle4,
    bootBrownAngle2,
    bootBrownAngle3,
    bootBrownAngle1,
    bootBrownQuality,
    bootBrownLifestyle2,
    bootBrownLifestyle,
  ]);
  const [lifestyleImage, setLifestyleImage] = useState(bootBrownLifestyle);
  const [qualityImage, setQualityImage] = useState(bootBrownLifestyle2);
  const [detailsImage, setDetailsImage] = useState(bootBrownDetails);
  const [variantSelected, setVariantSelected] = useState(false);
  const [isUnavailableOpen, setIsUnavailableOpen] = useState(false);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const mainImageRef = useRef<HTMLDivElement>(null);
  
  // Stock depuis la DB
const [stockData, setStockData] = useState<{
  variant_id: number;
  variant_name: string;
  code: string;
  size_label: string;
  stock_qty: number;
}[]>([]);

useEffect(() => {
  getProductStock('boots-classic').then(setStockData);
}, []);

const getStock = (colorName: string, size: string) => {
  const code = variantCodeByName[colorName];
  const entry = stockData.find(s => s.code === code && s.size_label === size);
  return entry ? entry.stock_qty : 999;
};

  const reviews = {
    "Maron foncé": [
      { name: "Ahmed K.", rating: 5, comment: "Excellentes boots ! Très confortables et robustes.", date: "Il y a 1 jour" },
      { name: "Mohamed S.", rating: 5, comment: "Qualité premium. Parfaites pour l'hiver.", date: "Il y a 3 jours" },
      { name: "Youssef R.", rating: 4, comment: "Très belles boots, bien chaudes. Un peu rigides au début.", date: "Il y a 1 semaine" },
    ],
    Noir: [
      { name: "Hassan M.", rating: 5, comment: "Boots de très haute qualité. Je les recommande vivement.", date: "Il y a 2 jours" },
      { name: "Samir L.", rating: 5, comment: "Parfaites pour toutes les occasions. Design élégant.", date: "Il y a 5 jours" },
      { name: "Karim B.", rating: 5, comment: "Confort exceptionnel et style intemporel.", date: "Il y a 1 semaine" },
    ],
    "Maron Nivec": [
      { name: "Ayoub E.", rating: 5, comment: "Couleur magnifique, finitions au top. Très confortable au quotidien.", date: "Il y a 1 jour" },
      { name: "Omar R.", rating: 5, comment: "Je suis fan du look ! Taille fidèle et bon maintien.", date: "Il y a 3 jours" },
      { name: "Reda T.", rating: 4, comment: "Bonne qualité générale, semelle solide. Un peu lourdes au début.", date: "Il y a 5 jours" },
      { name: "Anass A.", rating: 5, comment: "Parfaites pour l’hiver, bien chaudes et élégantes.", date: "Il y a 1 semaine" },
    ],
  } as const;

  const colors = [
    {
      name: "Maron foncé",
      value: "brown",
      image: bootBrownMain,
      thumbnail: bootBrownMain,
      additionalImages: [
        bootBrownAngle4,
        bootBrownAngle2,
        bootBrownAngle3,
        bootBrownAngle1,
        bootBrownQuality,
        bootBrownLifestyle2,
        bootBrownLifestyle,
      ],
      lifestyleImage: bootBrownLifestyle,
      qualityImage: bootBrownLifestyle2,
      detailsImage: bootBrownDetails,
    },
    {
      name: "Noir",
      value: "black",
      image: bootBlackMain,
      thumbnail: bootBlackMain,
      additionalImages: [
        bootBlackAngle1,
        bootBlackAngle2,
        bootBlackAngle3,
        bootBlackQuality,
        bootBlackLifestyle,
      ],
      lifestyleImage: bootBlackLifestyle,
      qualityImage: bootBlackQuality,
      detailsImage: bootBlackDetails,
    },
    {
      name: "Maron Nivec",
      value: "Maron Nivec",
      image: ayoubDetails,
      thumbnail: ayoubMain,
      additionalImages: [
        detailsAyoubAngle,
        ayoubAngle3,
        ayoubAngle1,
        ayoubAngle2,
        ayoubMain2,
      ],
      lifestyleImage: ayoubAngle2,
      qualityImage: ayoubQuality,
      detailsImage: detailsAyoubAngle,
    },
  ] as const;

  const sizes = ["39", "40", "41", "42", "43", "44"] as const;

  // Codes de variantes pour mise à jour d'URL
  const variantCodeByName: Record<string, string> = {
    "Maron foncé": "CaptainMF01",
    "Maron Nivec": "CaptainMN01",
    Noir: "CaptainBlack01",
  };

  const nameByVariantCode: Record<string, string> = {
    CaptainMF01: "Maron foncé",
    CaptainMN01: "Maron Nivec",
    CaptainBlack01: "Noir",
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
  const handleColorChange = (color: typeof colors[number]) => {
    setSelectedColor(color.name);
    setMainImage(color.image);
    setAdditionalImages(color.additionalImages);
    setLifestyleImage(color.lifestyleImage);
    setQualityImage(color.qualityImage);
    setDetailsImage(color.detailsImage);
    setVariantSelected(true);

    // Met à jour le paramètre ?variante dans l'URL pour partage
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

  const scrollThumbnails = (direction: "left" | "right") => {
    if (!thumbnailsRef.current) return;
    const firstItem = thumbnailsRef.current.querySelector("button");
    const itemSize = firstItem ? (firstItem as HTMLButtonElement).clientWidth : 64; // w-16 ou w-20
    const gap = parseInt(getComputedStyle(thumbnailsRef.current).gap || "8", 10) || 8; // gap-2 ou gap-4
    const scrollAmount = itemSize + gap; // 1 vignette à la fois

    const isLaptop = window.innerWidth >= 1024; // lg breakpoint

    if (isLaptop) {
      thumbnailsRef.current.scrollBy({
        top: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    } else {
      thumbnailsRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4 lg:space-y-0 lg:flex lg:items-start lg:gap-4">
            {/* Image principale */}
            <div className="w-full bg-gray-50 rounded-lg overflow-hidden lg:flex-1 lg:order-2" ref={mainImageRef}>
              <img src={mainImage} alt="Boots Classic" className="w-full h-auto max-h-[60vh] object-contain bg-white" />
            </div>

            {/* Miniatures: wrapper sans débordement + flèches */}
            <div className="relative overflow-hidden lg:overflow-visible lg:w-24 lg:order-1 lg:self-start">
              {additionalImages.length > 4 && (
                <>
                  {/* Flèches horizontales pour mobile/tablette */}
                  <button
                    onClick={() => scrollThumbnails("left")}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white border border-border rounded-full p-1 shadow-md lg:hidden"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => scrollThumbnails("right")}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white border border-border rounded-full p-1 shadow-md lg:hidden"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Flèches verticales pour laptop */}
                  <button
                    onClick={() => scrollThumbnails("left")}
                    className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 -translate-y-2 z-10 bg-white/80 hover:bg-white border border-border rounded-full p-1 shadow-md"
                  >
                    <ChevronLeft className="w-4 h-4 rotate-90" />
                  </button>
                  <button
                    onClick={() => scrollThumbnails("right")}
                    className="hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-2 z-10 bg-white/80 hover:bg-white border border-border rounded-full p-1 shadow-md"
                  >
                    <ChevronRight className="w-4 h-4 rotate-90" />
                  </button>
                </>
              )}
              <div
                ref={thumbnailsRef}
                className="flex gap-2 md:gap-4 overflow-x-auto scrollbar-hide md:overflow-visible w-full max-w-[280px] md:max-w-none mx-auto lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:w-24 lg:max-h-[60vh] lg:mx-0"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {additionalImages.map((media, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setMainImage(media);
                    }}
                    className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 border-border hover:border-primary transition-colors bg-white relative"
                  >
                    <img src={media} alt={`Boot media ${index + 1}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Boots Classic</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(387 avis)</span>
              </div>
              <div className="flex items-baseline gap-3 mb-2">
                <span className="line-through text-muted-foreground text-xl">399 Dh</span>
                <span className="text-3xl font-bold text-foreground">299 Dh</span>
              </div>
              <div>
                <div className="flex flex-col items-start gap-2">
                  <Badge variant="destructive" className="w-fit">
                    En promotion, Stock Limité
                  </Badge>
                </div>
              </div>
            </div>

            <div>
              <p className="text-foreground">Couleur: {selectedColor}</p>
            </div>

            {/* Color Selection with thumbnails */}
            <div>
              <div className="flex gap-3">
                {colors
                  .filter((color) => !(color as any).hidden)
                  .map((color) => (
                    <button
                      key={color.value}
                      onClick={() => handleColorChange(color)}
                      className="w-16 h-16 rounded-lg overflow-hidden border-2 transition-all hover:scale-105"
                      style={{
                        borderColor: selectedColor === color.name ? "hsl(var(--primary))" : "hsl(var(--border))",
                        borderWidth: selectedColor === color.name ? "3px" : "2px",
                      }}
                    >
                      <img src={color.thumbnail} alt={`Boot ${color.name}`} className="w-full h-full object-cover" />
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
  {sizes.map((size) => {
    const stock = getStock(selectedColor, size);
    const outOfStock = stock === 0;
    return (
      <button
        key={size}
        onClick={() => {
          if (outOfStock) return;
          setSelectedSize(size);
          setVariantSelected(true);
        }}
        disabled={outOfStock}
        className={`py-2 px-3 border rounded-md text-center transition-colors ${
          outOfStock
            ? 'border-border bg-muted text-muted-foreground line-through cursor-not-allowed opacity-50'
            : selectedSize === size
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-border bg-background hover:border-primary'
        }`}
      >
        {size}
        {outOfStock && <span className="block text-xs">0</span>}
      </button>
    );
  })}
</div>
            </div>

            {/* Order Form */}
            <div className="border-t pt-6">
              {!showOrderForm ? (
                <button
                  className="w-full bg-green-700 hover:bg-green-800 text-white py-6 text-lg font-medium rounded-md transition-colors"
                  onClick={() => setShowOrderForm(true)}
                >
                  Commander maintenant
                </button>
              ) : (
                <>
                  <h3 className="text-lg font-semibold mb-4">Informations de commande</h3>
                  <OrderForm
  selectedSize={selectedSize}
  selectedColor={selectedColor}
  productName="Boots Classic"
  price="299 Dh"
  variantCode={variantCodeByName[selectedColor]}
  sheetsEndpoint="https://script.google.com/macros/s/AKfycbxVHEebYjT3NngLfTr9eZSNKXCBCexLBlGghsbC7E95yOhYn2VBp6CIX4RJgOcYkbnnAw/exec"
  productId={1}
  variantId={stockData.find(s => s.code === variantCodeByName[selectedColor])?.variant_id ?? 0}
/>
                </>
              )}

              <Dialog open={isUnavailableOpen} onOpenChange={setIsUnavailableOpen}>
                <DialogContent className="sm:max-w-md rounded-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-xl">Variante indisponible</DialogTitle>
                    <DialogDescription>Cette variante est indisponible, veillez svp choisir Noir ou Maron Nivec</DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>

        {/* Product Features & Shipping Info */}
        <div className="mt-8">
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-8 lg:bg-muted lg:rounded-lg lg:p-8">
            <div>
              <h4 className="font-medium mb-4">Caractéristiques</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Cuir de Haute Qualité</li>
                <li>• Doublure Isolante pour l'Hiver</li>
                <li>• Semelles Antidérapantes</li>
                <li>• Imperméable et Résistant</li>
                <li>• Lacets Renforcés</li>
                <li>• Design Intemporel</li>
              </ul>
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
                  const content = document.getElementById("features-content");
                  const icon = document.getElementById("features-icon");
                  if (content && icon) {
                    content.classList.toggle("hidden");
                    icon.textContent = content.classList.contains("hidden") ? "+" : "−";
                  }
                }}
              >
                <h4 className="font-medium">Caractéristiques</h4>
                <span id="features-icon" className="text-lg font-light">
                  +
                </span>
              </button>
              <div id="features-content" className="hidden px-4 pb-4">
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Cuir de Haute Qualité</li>
                  <li>• Doublure Isolante pour l'Hiver</li>
                  <li>• Semelles Antidérapantes</li>
                  <li>• Imperméable et Résistant</li>
                  <li>• Lacets Renforcés</li>
                  <li>• Design Intemporel</li>
                </ul>
              </div>
            </div>

            <div className="bg-muted rounded-lg">
              <button
                className="w-full flex items-center justify-between p-4 text-left"
                onClick={() => {
                  const content = document.getElementById("shipping-content");
                  const icon = document.getElementById("shipping-icon");
                  if (content && icon) {
                    content.classList.toggle("hidden");
                    icon.textContent = content.classList.contains("hidden") ? "+" : "−";
                  }
                }}
              >
                <h4 className="font-medium">Livraison et Retour</h4>
                <span id="shipping-icon" className="text-lg font-light">
                  +
                </span>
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

        {/* Lifestyle Section */}
        <div className="mt-16">
          <div className="relative overflow-hidden rounded-2xl">
            <img src={lifestyleImage} alt={`Boots ${selectedColor} - lifestyle`} className="w-full h-96 object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-4xl font-bold mb-4">Élégance & Robustesse</h2>
                <p className="text-xl">Les boots parfaites pour l'hiver</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Section */}
        <div className="mt-16 bg-muted py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <img src={qualityImage} alt={`Boot ${selectedColor} - Qualité supérieure`} className="w-full h-auto rounded-lg" />
              </div>
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-foreground">Qualité Supérieure. Prix Honnêtes.</h2>
                <p className="text-foreground leading-relaxed">
                  Nos boots sont fabriquées avec les meilleurs matériaux pour garantir confort et durabilité. Un savoir-faire artisanal
                  pour des chaussures qui durent.
                </p>
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 fill-primary text-primary flex-shrink-0 mt-1" />
                    <span>Cuir premium sélectionné</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 fill-primary text-primary flex-shrink-0 mt-1" />
                    <span>Doublure chaude et confortable</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 fill-primary text-primary flex-shrink-0 mt-1" />
                    <span>Fabrication artisanale</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="mt-16 bg-muted py-16 hidden lg:block">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-16">Les Détails</h2>
            <div className="relative max-w-6xl mx-auto">
              <div className="hidden lg:block relative">
                <div className="flex items-center justify-center">
                  <img src={detailsImage} alt={`Boot ${selectedColor} - Détails`} className="w-auto h-[500px] object-contain" />
                </div>

                <div className="absolute top-8 left-[10%] max-w-[200px] text-center">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">Doublure intérieure en tissu chaud</span> assure le toucher le plus doux.
                  </p>
                  <div className="w-px h-20 bg-border mx-auto mt-2"></div>
                </div>

                <div className="absolute top-[30%] left-[5%] max-w-[220px] text-right">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">Tige en cuir robuste et résistant</span> offre une belle finition qui s'embellit avec le temps.
                  </p>
                  <div className="w-24 h-px bg-border ml-auto mt-2"></div>
                </div>

                <div className="absolute top-[20%] right-[8%] max-w-[200px] text-left">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">Lacets renforcés</span> ajoutent une finition durable et un look robuste.
                  </p>
                  <div className="w-24 h-px bg-border mt-2"></div>
                </div>

                <div className="absolute bottom-[30%] left-[8%] max-w-[200px] text-right">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">Semelles intermédiaires en liège</span> s'adaptent à vos pieds pour un confort toute la journée.
                  </p>
                  <div className="w-20 h-px bg-border ml-auto mt-2"></div>
                </div>

                <div className="absolute bottom-[25%] right-[5%] max-w-[220px] text-left">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">Construction Water Resistant</span> rend vos boots résistantes à l'eau et entièrement ressemelables.
                  </p>
                  <div className="w-24 h-px bg-border mt-2"></div>
                </div>

                {detailsImage !== detailsAyoubAngle && (
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 max-w-[220px] text-center">
                    <div className="w-px h-16 bg-border mx-auto mb-2"></div>
                    <p className="text-sm text-foreground">
                      <span className="font-semibold">Semelles extérieures en caoutchouc crantées</span> vous donnent l'adhérence supplémentaire nécessaire sur toutes les surfaces.
                    </p>
                  </div>
                )}
              </div>

              {/* Mobile Layout */}
              <div className="lg:hidden space-y-8">
                <div className="flex justify-center">
                  <img src={detailsImage} alt={`Boot ${selectedColor} - Détails`} className="w-full max-w-md h-auto object-contain" />
                </div>

                <div className="space-y-6">
                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Doublure intérieure en tissu chaud</h4>
                    <p className="text-sm text-muted-foreground">Assure le toucher le plus doux.</p>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Tige en cuir robuste et résistant</h4>
                    <p className="text-sm text-muted-foreground">Offre une belle finition qui s'embellit avec le temps.</p>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Lacets renforcés</h4>
                    <p className="text-sm text-muted-foreground">Ajoutent une finition durable et un look robuste.</p>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Semelles intermédiaires en liège</h4>
                    <p className="text-sm text-muted-foreground">S'adaptent à vos pieds pour un confort toute la journée.</p>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Construction Water Resistant</h4>
                    <p className="text-sm text-muted-foreground">Rend vos boots résistantes à l'eau et entièrement ressemelables.</p>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Semelles extérieures en caoutchouc crantées</h4>
                    <p className="text-sm text-muted-foreground">Vous donnent l'adhérence supplémentaire nécessaire sur toutes les surfaces.</p>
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
}

export default Boots;
