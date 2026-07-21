import { Link } from "wouter";
import { Heart, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { EMAIL } from "@/lib/contact";
import { SprechzeitenBox } from "@/components/sprechzeiten-box";
import { dogDoghouseGoldenPath } from "@/lib/assets";

export default function Wurfplanung() {
  useScrollAnimation();

  return (
    <section className="pt-32 md:pt-40 pb-24 md:pb-32 relative overflow-hidden bg-section">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={dogDoghouseGoldenPath}
          alt=""
          className="w-full h-full object-cover opacity-30"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/95 via-[#0a0a0a]/70 to-[#0a0a0a]" />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-[#0a0a0a] border border-gold/30 p-8 md:p-16 text-center animate-on-scroll shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-pulse-gold-soft">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-8">
            <Heart className="w-8 h-8 text-gold" />
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 text-white">Wurfplanung</h1>
          <p className="text-xl md:text-2xl text-gold mb-12 font-light">
            Wir befinden uns kurz vor der nächsten Wurfplanung.
          </p>

          <div className="text-left max-w-2xl mx-auto space-y-6 text-gray-300 font-light leading-relaxed mb-12">
            <p>
              Jeder Welpe aus unserem Hause wächst inmitten der Familie auf. Vor der Abgabe wird er mehrfach tierärztlich untersucht, geimpft, gechipt und regelmäßig entwurmt. Mit der Übergabe erhältst du die VDH/FCI-Ahnentafel sowie einen EU-Heimtierausweis.
            </p>
            <p>
              Damit ein Welpe in die richtigen Hände kommt, bitte ich um eine ausführliche, ehrliche Anfrage – am liebsten per E-Mail. Beschreibe dein Zuhause, deine Erfahrung mit großen Hunden und was du dir von einem Kangal erhoffst.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/kontakt">
              <Button
                className="bg-gold hover:bg-[#b8943a] text-black font-bold px-8 md:px-12 py-7 text-lg md:text-xl rounded-none transition-all"
                data-testid="button-wurfplanung-cta"
              >
                Jetzt informieren & Kontakt aufnehmen
              </Button>
            </Link>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 px-6 py-5 border border-gold text-gold hover:bg-gold hover:text-black transition-all font-medium tracking-wide"
              data-testid="link-email-wurfplanung"
            >
              <Mail size={16} /> E-Mail schreiben
            </a>
          </div>

          {/* Sprechzeiten-Box: E-Mail bevorzugt, Sprechzeiten, Telefon mit Hinweis */}
          <div className="flex justify-center mt-8">
            <SprechzeitenBox variant="hero" testIdPrefix="sprechzeiten-wurfplanung" />
          </div>
        </div>
      </div>
    </section>
  );
}
