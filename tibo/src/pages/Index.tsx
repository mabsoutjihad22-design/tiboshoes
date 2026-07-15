import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import logoTibo from "@/assets/logo-tibo.jpg";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

// Import sneakers images
import sneakerGrey from "@/assets/sneaker-grey.jpg";
import sneakerBlack from "@/assets/sneaker-black.jpg";
import sneakerNoirMain from "@/assets/sneaker-noir-main.png";
import sneakerBrown from "@/assets/sneaker-brown.jpg";
import lifestyleWhiteFeet from "@/assets/CoverSneakers.png";
import coverTiboMobile from "@/assets/sneakersCover.jpg";
import coverMobile2 from "@/assets/CoverMoble2.png";

// Import boots images
import bootBrownMain from "@/assets/boot-brown-main.jpg";
import bootBlackMain from "@/assets/boot-black-main.jpg";
import bootBrownLifestyle from "@/assets/boot-brown-lifestyle.jpg";
import bootBlackLifestyle from "@/assets/boot-black-lifestyle.jpg";
// Ajout des imports pour les nouvelles images
import lifestyleBlackFeet from "@/assets/boot-black-quality.jpg";
import lifestyleBrownFeet from "@/assets/lifestyle-black-feet.jpg";

const Index = () => {
  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );
  const mobilePlugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false })
  );
  const isMobile = useIsMobile();

  const testimonials = [
    "Meilleures boots à moins de 500 DH.",
    "Faites pour marcher.",
    "Parfaitement ajustées et soigneusement conçues.",
    "Ce seront les boots les plus confortables que vous ayez jamais portées."
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden p-5 md:p-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 opacity-95" />
        <div className="absolute inset-0">
          {isMobile ? (
            <img src={coverMobile2} alt="TIBO Shoes" className="w-full h-full object-cover" />
          ) : (
            <img src={lifestyleWhiteFeet} alt="TIBO Shoes" className="w-full h-full object-cover" />
          )}
        </div>

        <div className="relative z-10 px-4 max-w-4xl mx-auto md:mx-0 md:ml-16 lg:ml-24 text-center md:text-left w-full">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight hidden md:block">
            Style & Qualité
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto md:mx-0 hidden md:block">
            Découvrez notre collection de chaussures en cuir véritable, alliant élégance et confort
          </p>
          {/* Un seul bouton: fait défiler vers la sélection */}
          <div className="flex justify-center md:justify-start">
            <a href="#selection">
              <Button size="lg" className="text-lg px-8 py-6 group">
                Découvrir notre sélection
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-center text-sm font-medium tracking-wider text-muted-foreground mb-12 uppercase">
              Ce que les gens disent
            </h2>
            <Carousel
              plugins={[plugin.current]}
              className="w-full"
              onMouseEnter={plugin.current.stop}
              onMouseLeave={plugin.current.reset}
            >
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index}>
                    <div className="flex items-center justify-center py-12">
                      <p className="text-2xl md:text-3xl font-serif text-center text-foreground px-4">
                        "{testimonial}"
                      </p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-0 md:-left-12" />
              <CarouselNext className="right-0 md:-right-12" />
            </Carousel>
          </div>
        </div>
      </section>

      

      {/* Nouvelle section Boots et Sneakers avec 4 divisions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-16">Chaussures TIBO  L'élégance à chaque pas</h1>
            
            {/* Première rangée: Boot image + Texte */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              {/* Division 1: Image de boot à gauche */}
              <div className="rounded-xl overflow-hidden shadow-lg">
                <img 
                  src={lifestyleBlackFeet} 
                  alt="Boots TIBO en cuir noir" 
                  className="w-full h-auto object-cover"
                />
              </div>
              
              {/* Division 2: Texte de boot à droite */}
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                  Boots – Élégance intemporelle, confiance assurée
                </h2>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Découvrez l'alliance parfaite entre style classique et caractère affirmé. 
                  Les boots TIBO incarnent une élégance intemporelle, pensée pour ceux qui 
                  avancent avec assurance. Fabriquées en cuir véritable, elles offrent un 
                  maintien robuste, une finition soignée et un confort durable.
                </p>
                <div className="pt-4">
                  <Link to="/boots">
                    <Button size="lg" className="text-lg px-8 py-6 group">
                      Découvrir nos boots
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Deuxième rangée: Texte + Sneaker image */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Division 3: Texte de sneaker à gauche */}
              <div className="space-y-4 order-2 md:order-1">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                  Sneakers – Le raffinement au quotidien
                </h2>
                <p className="text-lg text-slate-700 leading-relaxed">
                  Les sneakers TIBO ne sont pas de simples baskets, mais une déclaration de style. 
                  Conçues en cuir premium, elles allient légèreté, confort et sophistication moderne. 
                  Leur design minimaliste s'adapte à toutes les occasions — du bureau à vos moments 
                  de détente. Chaque pas reflète votre élégance naturelle et votre personnalité affirmée.
                </p>
                <div className="pt-4">
                  <Link to="/sneakers">
                    <Button size="lg" className="text-lg px-8 py-6 group">
                      Découvrir nos sneakers
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
              
              {/* Division 4: Image de sneaker à droite */}
              <div className="rounded-xl overflow-hidden shadow-lg order-1 md:order-2">
                <img 
                  src={lifestyleBrownFeet} 
                  alt="Sneakers TIBO en cuir marron" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
	  
	  
	  
	  {/* Product Categories Section */}
      <section id="selection" data-lov-id="src\\pages\\Index.tsx:200:6" className="py-10 bg-background">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-slate-900 mb-16">Votre style commence ici  Collection TIBO</h1>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Sneakers Card */}
            <Link to="/sneakers" className="group">
              <div className="relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="grid grid-cols-2 gap-2 p-2 bg-muted">
                  <img 
                    src={sneakerGrey} 
                    alt="Sneaker Marron Foncé"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <img 
                    src={sneakerNoirMain} 
                    alt="Sneaker Noir"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <img 
                    src={sneakerBrown} 
                    alt="Sneaker Marron"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <img 
                    src={sneakerBlack} 
                    alt="Sneaker Blanc"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="p-6 bg-card">
                  <h2 className="text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    Sneakers
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    Collection Premium - Cuir Véritable
                  </p>
                  <div className="flex items-center text-primary font-semibold group-hover:gap-3 transition-all">
                    Découvrir
                    <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>

            {/* Boots Card */}
            <Link to="/boots" className="group">
              <div className="relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="grid grid-cols-2 gap-2 p-2 bg-muted">
                  <img 
                    src={bootBrownMain} 
                    alt="Boot Marron"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <img 
                    src={bootBlackMain} 
                    alt="Boot Noir"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <img 
                    src={bootBrownLifestyle} 
                    alt="Boot Lifestyle Marron"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <img 
                    src={bootBlackLifestyle} 
                    alt="Boot Lifestyle Noir"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="p-6 bg-card">
                  <h2 className="text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    Boots
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    Collection Classique - Élégance Intemporelle
                  </p>
                  <div className="flex items-center text-primary font-semibold group-hover:gap-3 transition-all">
                    Découvrir
                    <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
	  
	  
	  

      {/* Features Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Pourquoi choisir TIBO ?
              </h2>
              <p className="text-xl text-muted-foreground">
                Qualité exceptionnelle et service impeccable
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-primary-foreground">🚚</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Livraison Gratuite
                </h3>
                <p className="text-muted-foreground">
                  Partout au Maroc, paiement à la livraison
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-primary-foreground">✨</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Cuir Véritable
                </h3>
                <p className="text-muted-foreground">
                  Matériaux premium pour un confort optimal
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-primary-foreground">🔄</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Retour Facile
                </h3>
                <p className="text-muted-foreground">
                  Retour gratuit après essayage sur place
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default Index;
