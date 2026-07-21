import { Link } from "wouter";
import {
  Shield, Heart, ChevronRight, Mountain, Star, FileCheck, CheckCircle,
  Phone, Award, Users, Trophy, MapPin, Mail, Clock, Brain,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  EMAIL, OFFICE_HOURS_SHORT, PHONE_DISPLAY, PHONE_HINT_SHORT,
} from "@/lib/contact";
import { ZitatRotator } from "@/components/zitat-rotator";
import {
  dogMountainPath, profilePortraitBWPath, vdhFciLogosPath,
  dogStandingPath, twoDogsPath, puppyPath,
} from "@/lib/assets";

const trustBadges = [
  { icon: Shield, label: "Herdenschutz" },
  { icon: Mountain, label: "Original Rasse", highlight: true },
  { icon: Heart, label: "Gesundheit" },
  { icon: Star, label: "Zertifiziert" },
  { icon: FileCheck, label: "Geprüft" },
  { icon: CheckCircle, label: "Deutschland" },
];

const teaserCards = [
  {
    href: "/ueber-mich",
    img: profilePortraitBWPath,
    label: "Über mich",
    desc: "VDH-eingetragener Züchter aus Leidenschaft – über 20 Jahre Erfahrung mit der Rasse, mehr als 15 Jahre intern in der Zucht.",
  },
  {
    href: "/rasse",
    img: dogStandingPath,
    label: "Der Kangal",
    desc: "Anatolischer Hirtenhund: Charakter, Erscheinung, Anforderungen.",
  },
  {
    href: "/meine-hunde",
    img: twoDogsPath,
    label: "Meine Hunde",
    desc: "Galerie meiner Sicimogullari Kangals – stark, sanft, treu.",
  },
  {
    href: "/wurfplanung",
    img: puppyPath,
    label: "Wurfplanung",
    desc: "Aktuelle Welpen-Planung & wie eine Anfrage ablaufen kann.",
  },
];

export default function Home() {
  useScrollAnimation();

  return (
    <>
      {/* HERO */}
      <section
        id="hero"
        className="relative min-h-[100dvh] w-full overflow-hidden flex items-center pt-24 pb-16"
      >
        <div className="absolute inset-0 z-0">
          <img
            src={dogMountainPath}
            alt="Kangal in anatolischer Berglandschaft"
            className="w-full h-full object-cover object-center animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/95 via-[#0a0a0a]/60 to-[#0a0a0a]/85" />
        </div>

        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 22 }).map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100 + 100}%`,
                animation: `floatParticles ${Math.random() * 10 + 10}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
              <span className="text-gold tracking-[0.25em] text-xs md:text-sm font-semibold uppercase mb-4 block">
                VDH & FCI Zuchtstätte
              </span>
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-4">
                <span className="gold-text-shimmer">Sicimogullari</span>
                <br />
                <span className="text-white">Kangal</span>
              </h1>
              <p className="text-base md:text-lg text-gold/90 tracking-wider mb-6 font-light">
                Anatolischer Hirtenhund · Waghäusel-Kirrlach
              </p>
              <p className="text-base md:text-lg text-gray-300 mb-8 max-w-xl leading-relaxed font-light">
                Herzlich Willkommen – ich freue mich über Ihr Interesse an dieser faszinierenden Hunderasse!
              </p>

              <div className="inline-flex items-center gap-4 bg-white/95 px-5 py-3 rounded-md mb-8 shadow-[0_0_30px_rgba(201,169,110,0.25)] border border-gold/40 hover:border-gold transition-all">
                <img
                  src={vdhFciLogosPath}
                  alt="VDH und FCI offizielle Logos"
                  className="h-12 md:h-14 object-contain"
                  data-testid="img-vdh-fci-logos"
                />
              </div>

              {/* Zitate-Rotator – 30 Zitate, Wechsel alle 8s */}
              <div className="mb-7 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <ZitatRotator />
              </div>

              {/* Buttons: Wurfplanung (primär) + Kangal-Test direkt darunter */}
              <div className="flex flex-col items-start gap-4 mb-6">
                <Link href="/wurfplanung">
                  <Button
                    className="animate-pulse-gold bg-gold hover:bg-[#b8943a] text-black font-bold px-7 py-6 text-base md:text-lg rounded-none transition-all shadow-[0_0_20px_rgba(201,169,110,0.3)] flex items-center gap-2 group"
                    data-testid="button-hero-cta"
                  >
                    Zur Wurfplanung
                    <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>

                <Link
                  href="/kangal-test"
                  className="btn-kangal-test inline-flex items-center justify-center gap-2"
                  data-testid="button-hero-kangal-test"
                >
                  <Brain size={16} className="opacity-90" />
                  Bist du bereit für einen Kangal? <span aria-hidden="true">→</span> Zum Test
                </Link>
              </div>

              <div className="flex items-center gap-3 text-gray-400">
                <div className="h-[1px] w-10 bg-gold" />
                <span className="font-display text-sm tracking-widest">Ergün Yildirim</span>
              </div>
            </div>

            {/* Ergün-Stempel + VDH-Siegel */}
            <div className="lg:col-span-5 flex flex-col items-center gap-6 animate-in fade-in slide-in-from-right-8 duration-1000 delay-500 fill-mode-both">
              <div className="vdh-seal animate-seal-float" data-testid="seal-vdh">
                <span className="font-display text-2xl font-bold gold-text-shimmer leading-none">VDH</span>
                <span className="text-[9px] text-gold/80 tracking-[0.25em] mt-1">EINGETRAGEN</span>
              </div>

              <div className="erguen-stamp w-full max-w-[420px] animate-stamp-float" data-testid="card-erguen-stamp">
                <div className="erguen-stamp-inner">
                  <div className="w-[100px] h-[100px] rounded-full border-[3px] border-gold mx-auto mb-4 overflow-hidden shadow-[0_0_30px_rgba(201,169,110,0.35)]">
                    <img
                      src={profilePortraitBWPath}
                      alt="Ergün Yildirim"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-display text-xl md:text-[22px] font-bold text-gold-bright tracking-[3px] mb-1">
                    ERGÜN YILDIRIM
                  </p>
                  <p className="text-[12px] text-[#d4af37] italic mb-3">Züchter aus Leidenschaft</p>
                  <p className="font-display text-3xl font-black gold-text-shimmer my-2">★ 20+ JAHRE ★</p>
                  <p className="text-[11px] text-gray-300 italic leading-snug px-3 mb-2">
                    Seit über zwei Jahrzehnten vertrauen Familien auf meine Erfahrung.
                  </p>
                  <div className="flex flex-col gap-1 my-3 text-[12px] text-gray-200 tracking-wider">
                    <span className="flex items-center justify-center gap-2"><Heart size={12} className="text-gold" /> Hundehaltung</span>
                    <span className="flex items-center justify-center gap-2"><Trophy size={12} className="text-gold" /> Zuchterfahrung</span>
                    <span className="flex items-center justify-center gap-2"><Users size={12} className="text-gold" /> Menschenkenntnis</span>
                  </div>
                  <div className="border-t border-gold/30 pt-3 mt-2">
                    <p className="text-[10px] text-gold tracking-[2px] uppercase opacity-90">
                      VDH · FCI · Original Anatolischer Hirtenhund
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-3 max-w-[420px]">
                {trustBadges.map((b, i) => (
                  <div
                    key={i}
                    className={`trust-badge ${b.highlight ? "badge-highlight" : ""}`}
                    data-testid={`trust-badge-${i}`}
                  >
                    <b.icon size={18} className="mb-1" />
                    <span>{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-gold/60 animate-bounce">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-[1px] h-8 bg-gold/60" />
        </div>
      </section>

      {/* WILLKOMMEN */}
      <section className="py-24 md:py-32 bg-deep">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl text-center animate-on-scroll">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            <span className="gold-text-shimmer">Herzlich Willkommen</span>
          </h2>
          <div className="gold-divider mb-10"><span className="text-xl">◆</span></div>
          <div className="space-y-6 text-lg text-gray-300 font-light leading-relaxed">
            <p>Herzlich Willkommen – ich freue mich über Ihr Interesse an dieser faszinierenden Hunderasse!</p>
            <p>Als verantwortungsbewusster Züchter lege ich Wert auf eine artgerechte und liebevolle Haltung.</p>
            <p>Von der Beratung bis hin zur Tiervermittlung stehe ich Ihnen gerne zur Verfügung.</p>
          </div>
          <p className="mt-10 text-gold font-display text-lg italic tracking-wide">– Ihr Ergün Yildirim</p>
        </div>
      </section>

      {/* TEASER GRID */}
      <section className="py-24 md:py-28 bg-section border-y border-[#1f1f1f]">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="text-center mb-14 animate-on-scroll">
            <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-4 block">
              Die Sicimogullari Welt
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Wo möchtest du beginnen?
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Jeder Bereich hat seine eigene Seite – wähle, was dich am meisten interessiert.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teaserCards.map((card, i) => (
              <Link
                key={card.href}
                href={card.href}
                className="group relative aspect-[4/5] overflow-hidden bg-deep border border-[#1f1f1f] hover:border-gold/60 transition-all animate-on-scroll"
                data-testid={`teaser-card-${i}`}
              >
                <img
                  src={card.img}
                  alt={card.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-gold tracking-[0.2em] text-xs font-semibold uppercase mb-2 block">
                    Mehr erfahren
                  </span>
                  <p className="text-white font-display text-xl mb-2">{card.label}</p>
                  <p className="text-gray-300 text-sm font-light leading-snug">{card.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-gold text-xs tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                    Öffnen <ChevronRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STREIFEN */}
      <section className="py-20 md:py-24 bg-deep">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-center bg-[#080808] border border-gold/30 p-8 md:p-12 animate-on-scroll">
            <div>
              <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-3 block">
                Bist du bereit?
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                Mach den Kangal-Test
              </h3>
              <p className="text-gray-400 leading-relaxed mb-0">
                5 ehrliche Fragen, eine ehrliche Einschätzung. Keine Verkaufsmasche – nur ehrlicher Rat zur Rasse.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 md:justify-end">
              <Link href="/kangal-test">
                <Button className="bg-gold hover:bg-[#b8943a] text-black font-bold px-7 py-6 rounded-none">
                  Test starten
                </Button>
              </Link>
              <Link href="/kontakt">
                <Button
                  variant="outline"
                  className="border-gold text-gold hover:bg-gold hover:text-black font-bold px-7 py-6 rounded-none bg-transparent"
                >
                  Direkt Kontakt
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* AUSZEICHNUNGEN TEASER */}
      <section className="py-20 md:py-24 bg-section border-t border-[#1f1f1f]">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl text-center animate-on-scroll">
          <Award className="text-gold w-10 h-10 mx-auto mb-4" />
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
            Anerkannt im VDH & FCI
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Mitglied im Landesverband Baden-Württemberg, Zucht streng nach FCI-Rassestandard.
            Sieh dir Bilder von Veranstaltungen und meine Mitgliedschaften im Detail an.
          </p>
          <Link href="/auszeichnungen">
            <Button
              variant="outline"
              className="border-gold text-gold hover:bg-gold hover:text-black font-bold px-7 py-6 rounded-none bg-transparent"
              data-testid="button-home-auszeichnungen"
            >
              Auszeichnungen ansehen <ChevronRight size={16} className="ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* KONTAKT QUICK – E-Mail prominent, dann Sprechzeiten, dann Telefon */}
      <section className="py-20 md:py-24 bg-deep border-t border-[#1f1f1f]">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          {/* Große E-Mail-Karte oben */}
          <a
            href={`mailto:${EMAIL}`}
            className="block mb-4 bg-gold/10 hover:bg-gold/15 border-2 border-gold hover:border-gold-bright p-6 md:p-8 transition-all text-center group"
            data-testid="card-email-quick"
          >
            <Mail className="text-gold w-7 h-7 md:w-8 md:h-8 mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-gold/80 mb-2">
              Bevorzugter Erstkontakt
            </p>
            <p className="font-display text-xl md:text-2xl text-gold font-bold break-all">
              {EMAIL}
            </p>
            <p className="text-xs text-gray-400 mt-2 italic">
              Antwort innerhalb von 24 Stunden
            </p>
          </a>

          {/* Sprechzeiten + Telefon + Standort */}
          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div
              className="bg-[#080808] border border-gold/30 p-6"
              data-testid="card-hours-quick"
            >
              <Clock className="text-gold w-6 h-6 mx-auto mb-2" />
              <p className="font-display text-sm tracking-wider">Sprechzeiten</p>
              <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                Mo–Fr 18–20 Uhr<br />Sa 10–14 Uhr
              </p>
            </div>
            <Link
              href="/kontakt"
              className="bg-[#080808] border border-[#1f1f1f] hover:border-gold/60 p-6 transition-colors"
              data-testid="card-phone-quick"
            >
              <Phone className="text-gold w-6 h-6 mx-auto mb-2" />
              <p className="font-display text-sm tracking-wider">Telefon</p>
              <p className="text-xs text-gray-300 mt-1">{PHONE_DISPLAY}</p>
              <p className="text-[10px] text-gray-500 mt-1 italic">
                ({PHONE_HINT_SHORT})
              </p>
            </Link>
            <Link
              href="/kontakt"
              className="bg-[#080808] border border-[#1f1f1f] hover:border-gold/60 p-6 transition-colors"
              data-testid="card-location-quick"
            >
              <MapPin className="text-gold w-6 h-6 mx-auto mb-2" />
              <p className="font-display text-sm tracking-wider">Standort</p>
              <p className="text-xs text-gray-500 mt-1">Waghäusel-Kirrlach</p>
            </Link>
          </div>
          <p className="sr-only" data-testid="text-office-hours-home">
            Telefonische Sprechzeiten: {OFFICE_HOURS_SHORT}.
          </p>
        </div>
      </section>
    </>
  );
}
