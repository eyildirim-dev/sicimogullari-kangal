import { Link } from "wouter";
import { ArrowUp } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { EMAIL } from "@/lib/contact";

export default function Datenschutz() {
  useScrollAnimation();

  return (
    <section className="pt-32 md:pt-40 pb-24 md:pb-32 bg-deep">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="animate-on-scroll">
          <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">Datenschutzerklärung</h1>
          <p className="text-gold text-sm tracking-widest uppercase mb-10">Information gemäß DSGVO</p>

          <div className="space-y-8 text-gray-300 leading-relaxed">
            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">1. Verantwortliche Stelle</h2>
              <p>
                Verantwortlich für die Datenverarbeitung auf dieser Website ist:
                <br />
                Ergün Yildirim, Sicimogullari Kangal (FCI), 68753 Waghäusel-Kirrlach, E-Mail:{" "}
                <a href={`mailto:${EMAIL}`} className="hover:text-gold underline underline-offset-4">
                  {EMAIL}
                </a>
                . Die vollständige Anschrift wird auf direkte Anfrage übermittelt.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">
                2. Erhebung und Verarbeitung personenbezogener Daten
              </h2>
              <p>
                Beim Besuch dieser Website werden technisch notwendige Daten (z. B. IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite) zur Sicherstellung des Betriebs erhoben. Eine darüber hinausgehende Verarbeitung personenbezogener Daten findet nur statt, wenn Sie uns diese aktiv übermitteln – insbesondere über das Kontaktformular oder den Kundenbereich.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">3. Kontaktformular</h2>
              <p>
                Wenn Sie das Kontaktformular auf dieser Website nutzen, werden die von Ihnen übermittelten Angaben (Name, E-Mail-Adresse, ggf. Telefonnummer und Ihre Nachricht) per E-Mail an{" "}
                <a href={`mailto:${EMAIL}`} className="hover:text-gold underline underline-offset-4">
                  {EMAIL}
                </a>{" "}
                weitergeleitet. Zusätzlich erhalten Sie an die von Ihnen angegebene E-Mail-Adresse eine automatische Eingangsbestätigung. Die Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und nicht zu Werbezwecken oder zum Aufbau eines Kundenprofils genutzt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und f DSGVO (Vertragsanbahnung bzw. berechtigtes Interesse an der Beantwortung Ihrer Anfrage).
              </p>
              <p className="mt-3">
                Für den technischen Versand der E-Mails nutzen wir den Dienstleister <strong>Resend (Resend Inc., 2261 Market Street #5039, San Francisco, CA 94114, USA)</strong> als Auftragsverarbeiter im Sinne des Art. 28 DSGVO. Im Rahmen des Versands kann eine Übermittlung Ihrer Angaben in die USA stattfinden; Resend ist nach dem EU-U.S. Data Privacy Framework zertifiziert. Die Inhalte Ihrer Nachricht werden im Mailpostfach des Verantwortlichen gespeichert und gelöscht, sobald die Anfrage abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.
              </p>
              <p className="mt-3">
                Zum Schutz vor automatisierten Einsendungen (Spam) verwendet das Formular ein technisches „Honeypot"-Feld. Es werden dabei keine zusätzlichen personenbezogenen Daten erhoben.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">4. Kundenbereich (Demo)</h2>
              <p>
                Der Kundenbereich ist aktuell nur eine illustrative Vorschau und enthält keine echten oder sensiblen Daten. Die Anmeldung erfolgt vollständig clientseitig: Beim Login wird ausschließlich ein Status-Flag lokal in Ihrem Browser (sessionStorage) gesetzt. Es werden weder Benutzername noch Passwort an einen Server übertragen, gespeichert oder verarbeitet.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">5. Cookies & lokaler Speicher</h2>
              <p>
                Diese Website verwendet keine Tracking-Cookies und bindet keine Drittanbieter-Analysen ein. Lediglich technische, lokale Speicherwerte (sessionStorage) werden für die Funktion des Kundenbereichs verwendet. Sie können diese Werte jederzeit über die Einstellungen Ihres Browsers löschen.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">5a. Externe Dienste (WhatsApp)</h2>
              <p>
                Falls auf dieser Website ein WhatsApp-Link angeboten wird, erfolgt erst beim aktiven Klick eine Weiterleitung zu wa.me bzw. WhatsApp (Meta Platforms Ireland Ltd.). Es werden vorher keine Daten an Meta/WhatsApp übertragen. Mit dem Klick willigen Sie ein, dass Ihre IP-Adresse und ggf. Geräteinformationen an WhatsApp übermittelt werden. Es gelten die Datenschutzbestimmungen von WhatsApp/Meta.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">6. Ihre Rechte</h2>
              <p>
                Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung Ihrer Daten sowie das Recht auf Widerspruch und Datenübertragbarkeit. Bitte richten Sie Ihre Anfrage formlos per E-Mail an{" "}
                <a href={`mailto:${EMAIL}`} className="hover:text-gold underline underline-offset-4">
                  {EMAIL}
                </a>
                . Zudem haben Sie das Recht, sich bei der zuständigen Aufsichtsbehörde zu beschweren.
              </p>
            </div>

            <div>
              <h2 className="text-gold font-display text-lg mb-3 tracking-wide">7. Änderungsvorbehalt</h2>
              <p>
                Wir behalten uns vor, diese Datenschutzerklärung jederzeit anzupassen, um sie geänderten rechtlichen Rahmenbedingungen oder Änderungen unseres Angebots gerecht zu werden. Es gilt jeweils die aktuelle, auf dieser Seite veröffentlichte Fassung.
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 mt-10 text-gold hover:text-gold-bright transition-colors text-sm tracking-wider"
            data-testid="button-datenschutz-top"
          >
            <ArrowUp size={14} /> Zurück zur Startseite
          </Link>
        </div>
      </div>
    </section>
  );
}
