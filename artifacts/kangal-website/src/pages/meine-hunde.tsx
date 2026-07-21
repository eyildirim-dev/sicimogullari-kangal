import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  dogSnowWalkingPath, twoDogsPath, dogPortraitClosePath, dogStandingPath,
  dogSittingPath, familyDogPath, puppyPath, puppyFrontPath, dogSnowSleepingPath,
} from "@/lib/assets";

export default function MeineHunde() {
  useScrollAnimation();

  return (
    <section className="pt-32 md:pt-40 pb-24 bg-section">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-4 block">
            Galerie
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">Meine Hunde</h1>
          <p className="text-gold text-lg">Majestätisch, stark und familienbezogen</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <div
            className="group relative aspect-[4/5] md:aspect-[4/5] lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[600px] overflow-hidden bg-deep border border-[#1f1f1f] animate-on-scroll"
            data-testid="card-dog-feature"
          >
            <img
              src={dogSnowWalkingPath}
              alt="Kangal läuft durch tiefen Schneegraben"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-2 block">
                Im Schnee – Imposant
              </span>
              <p className="text-white font-display text-xl md:text-2xl mb-1">
                Wenn andere zittern, läuft er weiter.
              </p>
              <p className="text-gray-300 text-sm font-light">
                Original Herdenschutz, geboren für jedes Wetter.
              </p>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/60 transition-colors duration-300" />
          </div>

          {[
            { src: twoDogsPath, label: "Das Rudel", desc: "Zwei Generationen, eine Familie" },
            { src: dogPortraitClosePath, label: "Im Blickkontakt", desc: "Tiefe Augen, ruhiges Gemüt" },
            { src: dogStandingPath, label: "Adult – Imposant", desc: "Kraftvoll, schützend, treu" },
            { src: dogSittingPath, label: "Adult – Souverän", desc: "Ruhig, wachsam, gelassen" },
            { src: familyDogPath, label: "Familienhund", desc: "Sanft im Umgang, treu im Wesen" },
            { src: puppyPath, label: "Welpe auf dem Arm", desc: "Aufgewachsen mit Liebe" },
            { src: puppyFrontPath, label: "Junge Persönlichkeit", desc: "Neugier trifft Größe" },
            { src: dogSnowSleepingPath, label: "Ruhe in der Kälte", desc: "Vom Wetter unbeeindruckt" },
          ].map((dog, i) => (
            <div
              key={i}
              className="group relative aspect-[4/5] overflow-hidden bg-deep border border-[#1f1f1f] animate-on-scroll"
              data-testid={`card-dog-${i}`}
            >
              <img
                src={dog.src}
                alt={dog.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-gold font-display text-xs tracking-[0.2em] uppercase mb-1">
                  {dog.label}
                </p>
                <p className="text-gray-300 text-sm font-light">{dog.desc}</p>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/60 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
