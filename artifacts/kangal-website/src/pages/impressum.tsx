import { Link } from "wouter";
import { ArrowUp } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  PHONE_AVAILABLE, PHONE_DISPLAY, PHONE_HREF, EMAIL,
  OFFICE_HOURS, PHONE_HINT,
} from "@/lib/contact";

export default function Impressum() {
  useScrollAnimation();

  return (
    <section className="pt-32 md:pt-40 pb-24 md:pb-32 bg-section">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="animate-on-scroll">
          <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">Impressum</h1>
          <p className="text-gold text-sm tracking-widest uppercase mb-10">Angaben gemäß § 5 TMG</p>

          <div className="space-y-8 text-gray-300 leading-relaxed">
            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">Anbieter</h2>
              <p>
                Ergün Yildirim
                <br />
                Sicimogullari Kangal (FCI)
                <br />
                68753 Waghäusel-Kirrlach
                <br />
                Baden-Württemberg, Deutschland
              </p>
              <p className="text-sm text-gray-400 mt-3 italic">
                Die vollständige Anschrift wird auf direkte Anfrage per E-Mail oder Telefon zur Verfügung gestellt.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">Kontakt</h2>
              {/* 1. E-Mail ZUERST */}
              <p className="mb-4">
                <span className="text-gold font-medium">E-Mail:</span>{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-gold hover:text-gold-bright underline underline-offset-4 break-all"
                  data-testid="link-email-impressum"
                >
                  {EMAIL}
                </a>
              </p>

              {/* 2. Sprechzeiten */}
              <div
                className="bg-[#0a0a0a]/80 border border-gold/40 border-l-4 border-l-gold rounded-md p-4 mb-4 max-w-md"
                data-testid="text-office-hours-impressum"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-gold/80 mb-2">
                  Telefonische Sprechzeiten
                </p>
                <ul className="text-sm space-y-1">
                  {OFFICE_HOURS.map((row) => (
                    <li key={row.day} className="flex justify-between gap-3">
                      <span className="text-gray-400">{row.day}</span>
                      <span className="text-gray-200">{row.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Telefon mit Hinweis */}
              <p>
                <span className="text-gray-400">Telefon:</span>{" "}
                {PHONE_AVAILABLE ? (
                  <a
                    href={PHONE_HREF}
                    className="hover:text-gold underline underline-offset-4"
                    data-testid="link-phone-impressum"
                  >
                    {PHONE_DISPLAY}
                  </a>
                ) : (
                  <span className="text-gray-300" data-testid="link-phone-impressum">
                    {PHONE_DISPLAY}
                  </span>
                )}
                <br />
                <span className="text-xs text-gray-500 italic">({PHONE_HINT})</span>
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">
                Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
              </h2>
              <p>
                Ergün Yildirim, 68753 Waghäusel-Kirrlach
                <br />
                Vollständige Anschrift auf Anfrage.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">Zuchtinformationen</h2>
              <p>
                Eingetragener Züchter im Verband für das Deutsche Hundewesen (VDH) für die Rasse „Anatolischer Hirtenhund" (FCI-Standard). Internationaler Zwingernamenschutz F.C.I. Nr. 1102/2016.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">Haftung für Links</h2>
              <p>
                Unser Angebot enthält gegebenenfalls Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">Urheberrecht</h2>
              <p>
                Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten – insbesondere alle Fotografien der Hunde sowie Portraits – unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 mt-10 text-gold hover:text-gold-bright transition-colors text-sm tracking-wider"
            data-testid="button-impressum-top"
          >
            <ArrowUp size={14} /> Zurück zur Startseite
          </Link>
        </div>
      </div>
    </section>
  );
}
