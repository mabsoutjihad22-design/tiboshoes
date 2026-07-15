import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import lifestyleWhiteFeet from "@/assets/lifestyle-white-feet.jpg";
import lifestyleBrownFeet from "@/assets/lifestyle-brown-feet.jpg";
import bootBlackQuality from "@/assets/boot-black-quality.jpg";
// RETIRER cette ligne si présente:
// import logoTibo from "@/assets/LogoTiboTransparant.png";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative py-16 bg-muted">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">À propos de TIBO</h1>
          <p className="text-muted-foreground mb-6">
            Le style et la durabilité au quotidien, pour chaque pas.
          </p>
          <a href="#histoire">
            <Button size="lg" className="px-6">Découvrir notre histoire</Button>
          </a>
        </div>
      </section>

      {/* Notre histoire */}
      <section id="histoire" className="py-12">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Notre histoire</h2>
            <p className="text-muted-foreground leading-relaxed">
              Chez TIBO, nous croyons que chaque pas compte. Nous avons commencé
              avec une idée simple&nbsp;: créer une marque de chaussures en cuir
              véritable, alliant confort et élégance. Notre passion pour
              l’artisanat et le détail se reflète dans chaque paire, pensée pour
              durer et accompagner votre quotidien.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src={bootBlackQuality} alt="Artisanat du cuir" className="w-full h-auto object-cover" />
          </div>
        </div>
      </section>

      {/* Notre mission */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-xl overflow-hidden shadow-lg order-2 md:order-1">
            <img src={lifestyleWhiteFeet} alt="Collection TIBO" className="w-full h-auto object-cover" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Notre mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              Nous créons des collections de chaussures de qualité supérieure,
              conçues pour le confort, le style et la durabilité. Chaque détail
              compte, du cuir sélectionné à la conception ergonomique, pour des
              modèles qui vous accompagnent longtemps.
            </p>
          </div>
        </div>
      </section>

      {/* Notre vision */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Notre vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              Devenir une marque de référence internationale, reconnue pour
              l’excellence du cuir, l’intégrité et la satisfaction de nos
              clients. Nous aspirons à un avenir responsable, durable et élégant.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src={lifestyleBrownFeet} alt="Vision TIBO" className="w-full h-auto object-cover" />
          </div>
        </div>
      </section>

      {/* Nos valeurs */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-10">Nos valeurs</h2>
          <p className="text-center text-muted-foreground mb-10">
            Les principes qui guident chacune de nos actions et créations
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Qualité artisanale", desc: "Chaque paire est conçue avec précision et passion." },
              { title: "Confort et durabilité", desc: "Un cuir véritable et des finitions étudiées pour durer." },
              { title: "Innovation responsable", desc: "Allier modernité et respect de l'environnement." },
              { title: "Transparence", desc: "Des matériaux choisis avec soin et des circuits clairs." },
              { title: "Élégance intemporelle", desc: "Des designs minimalistes, raffinés et adaptés au quotidien." },
              { title: "Service fiable", desc: "Une écoute attentive et une expérience client sereine." },
            ].map((item, idx) => (
              <div key={idx} className="bg-card border border-border rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/sneakers">
              <Button size="lg">Explorer nos collections</Button>
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default About;