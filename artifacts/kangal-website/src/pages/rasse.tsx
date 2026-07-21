import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { dogCappadociaPath } from "@/lib/assets";

export default function Rasse() {
  useScrollAnimation();

  return (
    <section className="pt-32 md:pt-40 pb-24 md:pb-32 bg-deep relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={dogCappadociaPath}
          alt=""
          className="w-full h-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/85 to-[#0a0a0a]" />
      </div>
      <div className="container relative mx-auto px-4 md:px-8 max-w-4xl text-center animate-on-scroll">
        <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-4 block">
          Rassestandard
        </span>
        <h1 className="font-display text-3xl md:text-5xl font-bold mb-6">Der Kangal</h1>
        <div className="w-24 h-1 bg-gold mx-auto mb-8" />
        <h2 className="text-xl text-gray-400 mb-10 tracking-widest uppercase">
          Anatolischer Hirtenhund (FCI Standard)
        </h2>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light mb-12">
          Der Kangal ist eine uralte Herdenschutzhundrasse aus der Türkei. Sie zeichnen sich durch extreme Widerstandsfähigkeit, Intelligenz und absolute Loyalität gegenüber ihrer Familie oder Herde aus. Bei Gefahr agieren sie furchtlos, sind ansonsten aber tiefenentspannt und souverän.
        </p>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          {[
            { title: "Charakter", text: "Ausgeglichen, mutig, unabhängig. Sehr misstrauisch gegenüber Fremden, aber liebevoll zur eigenen Familie." },
            { title: "Erscheinung", text: "Groß, kraftvoll, schwer gebaut. Dichtes Haarkleid mit charakteristischer schwarzer Maske." },
            { title: "Anforderungen", text: "Benötigt viel Platz, eine klare, ruhige Führung und am besten eine Aufgabe oder ein Grundstück zum Bewachen." },
          ].map((card, i) => (
            <div
              key={i}
              className="p-8 border border-[#1f1f1f] bg-section hover:-translate-y-2 hover:border-gold/40 transition-all duration-300"
              data-testid={`card-rasse-${i}`}
            >
              <h3 className="text-gold font-display text-xl mb-4 font-bold">{card.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
          <Link href="/kangal-test">
            <Button className="bg-gold hover:bg-[#b8943a] text-black font-bold px-7 py-6 rounded-none">
              Bin ich bereit für einen Kangal? <ChevronRight size={16} className="ml-1" />
            </Button>
          </Link>
          <Link href="/meine-hunde">
            <Button
              variant="outline"
              className="border-gold text-gold hover:bg-gold hover:text-black font-bold px-7 py-6 rounded-none bg-transparent"
            >
              Meine Hunde ansehen
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
