import {
  Award, Shield, Heart, Info, CheckCircle, Eye, Activity,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { profilePortraitBWPath, puppyPath } from "@/lib/assets";

export default function UeberMich() {
  useScrollAnimation();

  return (
    <>
      <section className="pt-32 md:pt-40 pb-24 bg-section relative">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative animate-on-scroll order-2 md:order-1">
              <div className="aspect-square max-w-md mx-auto rounded-full p-2 border-2 border-gold/30 relative">
                <div className="absolute inset-0 rounded-full border border-gold animate-[spin_60s_linear_infinite] opacity-50" />
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#0a0a0a]">
                  <img
                    src={profilePortraitBWPath}
                    alt="Ergün Yildirim — Portrait"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#0a0a0a] border border-gold/30 p-6 shadow-2xl">
                <Award className="text-gold w-12 h-12 mb-2" />
                <p className="font-display text-lg font-bold tracking-wide">VDH Züchter</p>
                <p className="text-sm text-gray-400">Aus Leidenschaft</p>
              </div>
            </div>

            <div className="animate-on-scroll order-1 md:order-2">
              <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-4 block">
                Über mich
              </span>
              <h1 className="font-display text-3xl md:text-5xl font-bold mb-6 flex items-center gap-4">
                <span className="w-12 h-[2px] bg-gold block" />
                Ergün Yildirim
              </h1>
              <h2 className="text-xl md:text-2xl text-gold mb-6 font-light">
                Als verantwortungsbewusster Züchter lege ich Wert auf eine artgerechte und liebevolle Haltung.
              </h2>
              <div className="space-y-4 text-gray-300 font-light leading-relaxed mb-8">
                <p>
                  Der Kangal ist seit meiner Kindheit meine größte Leidenschaft. Ich lebe zusammen mit meiner Familie und meinen Hunden im wunderschönen Waghäusel-Kirrlach in Baden-Württemberg.
                </p>
                <p>
                  Tägliche Spaziergänge, viel Platz und vor allem Liebe prägen den Alltag unserer Hunde. Ich bin einer der wenigen VDH-eingetragenen Züchter für den Anatolischen Hirtenhund in ganz Deutschland.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Shield, text: "Beschützer-Talent" },
                  { icon: Heart, text: "Sanftheit" },
                  { icon: Info, text: "Ruhendes Wesen" },
                  { icon: CheckCircle, text: "Anhänglichkeit" },
                  { icon: Eye, text: "Empathie" },
                  { icon: Activity, text: "Anpassungsfähigkeit" },
                ].map((trait, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-[#0a0a0a] p-4 border border-[#1f1f1f] hover:border-gold/50 transition-colors"
                  >
                    <trait.icon className="text-gold w-5 h-5 shrink-0" />
                    <span className="font-medium text-sm tracking-wide">{trait.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ZUCHTZIELE & WELPENAUFZUCHT */}
      <section className="py-24 md:py-32 bg-deep border-y border-[#1f1f1f]">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="animate-on-scroll">
              <h3 className="font-display text-2xl md:text-4xl font-bold mb-8">Zuchtziele</h3>
              <blockquote className="border-l-4 border-gold pl-6 py-2 mb-8">
                <p className="text-xl text-gray-300 font-light italic leading-relaxed">
                  "Unser oberstes Ziel ist es, den ursprünglichen, wesensfesten Charakter des Kangals zu erhalten – gesund, robust und klar im Kopf."
                </p>
              </blockquote>
              <p className="text-gray-400 leading-relaxed">
                Wir verpaaren ausschließlich wesensfeste, HD/ED-freie und uneingeschränkt zuchttaugliche Hunde. Gesundheit und Charakter stehen bei uns an erster Stelle, weit vor äußeren Merkmalen.
              </p>
            </div>

            <div className="animate-on-scroll">
              <h3 className="font-display text-2xl md:text-4xl font-bold mb-8">Welpenaufzucht</h3>
              <div className="space-y-6 text-gray-400 leading-relaxed">
                <p>
                  Unsere Welpen wachsen inmitten der Familie auf. Sie lernen frühzeitig Alltagsgeräusche, Kinder und andere Tiere kennen, um bestmöglich sozialisiert zu sein.
                </p>
                <p>
                  Jeder Welpe wird vor der Abgabe mehrfach tierärztlich untersucht, geimpft, gechipt und regelmäßig entwurmt. Bei Abgabe erhalten sie ihre VDH/FCI-Ahnentafel sowie einen EU-Heimtierausweis.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-20 md:mt-28 animate-on-scroll">
            <div className="relative grid md:grid-cols-5 gap-0 border border-[#1f1f1f] overflow-hidden bg-[#080808]">
              <div className="md:col-span-3 relative aspect-[4/3] md:aspect-auto md:min-h-[500px] overflow-hidden">
                <img
                  src={puppyPath}
                  alt="Ergün Yildirim mit Kangal-Welpe"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#080808]/40 md:to-[#080808]/80" />
              </div>
              <div className="md:col-span-2 p-8 md:p-12 flex flex-col justify-center bg-[#080808]">
                <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-4">
                  Aus erster Hand
                </span>
                <h4 className="font-display text-2xl md:text-3xl font-bold text-white mb-6 leading-tight">
                  Jeder Welpe wird mit Hand und Herz aufgezogen.
                </h4>
                <p className="text-gray-400 leading-relaxed mb-6">
                  Vom ersten Atemzug bis zum Tag der Übergabe sind unsere Welpen Teil der Familie. Wir kennen jeden Charakter, jede Stärke – und vermitteln ausschließlich an Menschen, die der Rasse und dem Tier gerecht werden.
                </p>
                <div className="flex items-center gap-3 text-gold">
                  <div className="h-[1px] w-8 bg-gold" />
                  <span className="font-display text-sm tracking-widest uppercase">Ergün Yildirim</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
