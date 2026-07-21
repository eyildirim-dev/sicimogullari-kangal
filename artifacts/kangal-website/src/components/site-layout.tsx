import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Menu, X, Mail, MessageCircle } from "lucide-react";
import {
  PHONE_AVAILABLE,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_AVAILABLE,
  WHATSAPP_HREF,
  EMAIL,
  OFFICE_HOURS_SHORT,
  PHONE_HINT_SHORT,
} from "@/lib/contact";
import { vdhFciLogosPath } from "@/lib/assets";

const navItems: { label: string; path: string }[] = [
  { label: "Über mich", path: "/ueber-mich" },
  { label: "Der Kangal", path: "/rasse" },
  { label: "Meine Hunde", path: "/meine-hunde" },
  { label: "Wurfplanung", path: "/wurfplanung" },
  { label: "Kangal-Test", path: "/kangal-test" },
  { label: "Auszeichnungen", path: "/auszeichnungen" },
  { label: "Kundenbereich", path: "/kundenbereich" },
  { label: "Kontakt", path: "/kontakt" },
];

export function SiteLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [location]);

  return (
    <div className="min-h-[100dvh] bg-deep text-[#e0e0e0] font-sans selection:bg-[#c9a96e] selection:text-black">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-header transition-all duration-300">
        <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <Link
            href="/"
            className="text-gold font-display text-base md:text-xl font-bold tracking-wider flex items-center gap-2 hover:text-gold-bright transition-colors"
            aria-label="Sicimogullari Kangal — Zur Startseite"
            data-testid="link-home-logo"
          >
            Sicimogullari Kangal
            <span className="text-xs font-normal text-muted-foreground hidden sm:inline">(FCI)</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] xl:text-sm font-medium tracking-wide whitespace-nowrap">
            {navItems.map((item) => {
              const isActive = location === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`transition-colors duration-300 ${
                    isActive ? "text-gold" : "hover:text-gold"
                  }`}
                  data-testid={`nav-${item.path.slice(1)}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            {/* E-MAIL ZUERST – immer sichtbar */}
            <a
              href={`mailto:${EMAIL}`}
              className="hidden md:flex items-center gap-2 bg-gold text-black border border-gold px-3 py-2 hover:bg-gold-bright transition-all text-sm font-bold whitespace-nowrap"
              data-testid="link-email-header"
              title={`E-Mail an ${EMAIL}`}
            >
              <Mail size={14} />
              <span>E-Mail</span>
              <span className="hidden 2xl:inline">schreiben</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="md:hidden text-black bg-gold p-2 border border-gold hover:bg-gold-bright"
              aria-label={`E-Mail an ${EMAIL}`}
              data-testid="link-email-mobile"
            >
              <Mail size={18} />
            </a>

            {/* DANN Telefon mit Sprechzeiten-Hinweis */}
            {PHONE_AVAILABLE ? (
              <a
                href={PHONE_HREF}
                className="hidden md:flex items-center gap-2 text-gold border border-gold/40 px-3 py-2 hover:bg-gold/10 transition-all text-sm font-medium whitespace-nowrap"
                data-testid="link-phone-header"
                title={`Telefon ${PHONE_DISPLAY} – ${OFFICE_HOURS_SHORT} (${PHONE_HINT_SHORT})`}
              >
                <Phone size={14} />
                <span className="hidden 2xl:inline">{PHONE_DISPLAY}</span>
                <span className="2xl:hidden">Anrufen</span>
              </a>
            ) : (
              <Link
                href="/kontakt"
                className="hidden md:flex items-center gap-2 text-gold/80 border border-gold/30 px-3 py-2 text-sm font-medium hover:bg-gold/10 whitespace-nowrap"
                title="Telefonnummer auf Anfrage – siehe Kontaktformular"
                data-testid="link-phone-header"
              >
                <Phone size={14} /> {PHONE_DISPLAY}
              </Link>
            )}
            {PHONE_AVAILABLE ? (
              <a
                href={PHONE_HREF}
                className="md:hidden text-gold p-2 border border-gold/40"
                aria-label={`Telefon ${PHONE_DISPLAY} – ${PHONE_HINT_SHORT}`}
                title={`${OFFICE_HOURS_SHORT} (${PHONE_HINT_SHORT})`}
                data-testid="link-phone-mobile"
              >
                <Phone size={18} />
              </a>
            ) : (
              <Link
                href="/kontakt"
                className="md:hidden text-gold p-2 border border-gold/40"
                aria-label="Telefon auf Anfrage – zum Kontaktformular"
                data-testid="link-phone-mobile"
              >
                <Phone size={18} />
              </Link>
            )}
            <button
              type="button"
              className="lg:hidden text-gold p-2 -mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#0a0a0a] border-b border-[#1f1f1f] p-4 flex flex-col gap-2 shadow-2xl animate-in slide-in-from-top-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-left text-base font-display p-3 hover:text-gold transition-colors border-b border-[#1f1f1f]/50"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main>{children}</main>

      {/* FOOTER */}
      <footer className="bg-[#050505] border-t border-[#111111] py-14">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 items-start mb-10">
            <div>
              <p className="font-display text-gold text-lg tracking-wider mb-3">
                Sicimogullari Kangal <span className="text-gray-500 text-sm">(FCI)</span>
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Eingetragener Züchter im VDH für Anatolischer Hirtenhund.
                <br />
                Waghäusel-Kirrlach · Baden-Württemberg
              </p>
              <div className="mt-4 inline-block bg-white/95 px-3 py-1.5 rounded">
                <img src={vdhFciLogosPath} alt="VDH FCI" className="h-7 object-contain" />
              </div>
            </div>

            <div>
              <p className="text-xs text-gold tracking-[0.25em] uppercase mb-4">Direkt</p>
              {/* 1. E-MAIL ZUERST */}
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-sm text-gold hover:text-gold-bright mb-2 break-all font-medium"
                data-testid="link-email-footer"
              >
                <Mail size={14} className="text-gold" /> {EMAIL}
              </a>
              {/* 2. TELEFON – mit "nur zu den Sprechzeiten"-Hinweis */}
              {PHONE_AVAILABLE ? (
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-gold"
                  data-testid="link-phone-footer"
                  title={`Telefon ${PHONE_DISPLAY} – ${PHONE_HINT_SHORT}`}
                >
                  <Phone size={14} className="text-gold" /> {PHONE_DISPLAY}
                </a>
              ) : (
                <span
                  className="flex items-center gap-2 text-sm text-gray-400"
                  data-testid="link-phone-footer"
                >
                  <Phone size={14} className="text-gold" /> Telefon {PHONE_DISPLAY}
                </span>
              )}
              <p className="text-[11px] text-gray-500 italic ml-[22px] mt-0.5 mb-2">
                ({PHONE_HINT_SHORT})
              </p>
              {/* 3. SPRECHZEITEN */}
              <p
                className="flex items-start gap-2 text-xs text-gray-500 italic mb-3 ml-[22px]"
                data-testid="text-office-hours-footer"
              >
                Sprechzeiten: {OFFICE_HOURS_SHORT}
              </p>
              {WHATSAPP_AVAILABLE ? (
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-green-400"
                >
                  <MessageCircle size={14} className="text-green-400" /> WhatsApp
                </a>
              ) : (
                <span className="flex items-center gap-2 text-sm text-gray-400">
                  <MessageCircle size={14} className="text-green-400" /> WhatsApp auf Anfrage
                </span>
              )}
            </div>

            <div>
              <p className="text-xs text-gold tracking-[0.25em] uppercase mb-4">Rechtliches</p>
              <div className="flex flex-col gap-2 text-sm">
                <Link href="/impressum" className="text-left text-gray-300 hover:text-gold transition-colors">
                  Impressum
                </Link>
                <Link href="/datenschutz" className="text-left text-gray-300 hover:text-gold transition-colors">
                  Datenschutzerklärung
                </Link>
                <Link href="/kontakt" className="text-left text-gray-300 hover:text-gold transition-colors">
                  Kontakt
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-[#1a1a1a] pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
            <p>© 2026 Sicimogullari Kangal (FCI) – Ergün Yildirim. Alle Rechte vorbehalten.</p>
            <p className="italic">Designed with ❤️ für die Rasse.</p>
          </div>
        </div>
      </footer>

      {/* WHATSAPP FAB */}
      {WHATSAPP_AVAILABLE && (
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp-Chat starten – Hinweis: führt zu Meta/WhatsApp"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white flex items-center justify-center shadow-2xl animate-pulse-whatsapp transition-all hover:scale-110 group"
          data-testid="link-whatsapp-floating"
        >
          <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true">
            <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39-.054 0-.108-.024-.182-.066-.756-.357-1.4-.762-2.142-1.55-.197-.222-1.105-1.046-1.105-1.328 0-.18.218-.295.39-.434.183-.149.336-.336.473-.535.205-.296.365-.642.487-.974.066-.184.151-.35.151-.547 0-.114-.024-.213-.065-.314-.078-.197-.43-1.046-.612-1.408-.082-.165-.198-.197-.346-.197-.082 0-.148-.014-.247-.014-.149 0-.25.014-.396.073-.346.135-.69.395-.917.692-.5.654-.692 1.55-.504 2.397.347 1.557 1.456 3.213 2.668 4.255.937.804 2.024 1.443 3.196 1.745.625.16 1.296.255 1.94.116.71-.155 1.34-.567 1.654-1.235.188-.4.314-.857.346-1.296.014-.195.024-.39-.064-.572-.116-.246-.476-.396-.733-.503-.252-.105-1.078-.518-1.275-.518zM16.041 6.04C10.508 6.04 6 10.547 6 16.082c0 1.866.512 3.696 1.483 5.302l-1.598 4.71 4.844-1.534c1.555.873 3.331 1.336 5.143 1.336 5.534 0 10.041-4.508 10.041-10.041S21.575 6.04 16.041 6.04zm0 18.358c-1.594 0-3.158-.43-4.524-1.246l-.323-.193-3.36 1.064 1.085-3.297-.21-.336c-.91-1.452-1.39-3.13-1.39-4.85 0-4.85 3.95-8.8 8.8-8.8 4.85 0 8.8 3.95 8.8 8.8 0 4.85-3.95 8.85-8.8 8.85z" />
          </svg>
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#0a0a0a] border border-gold/30 text-gold text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Erst E-Mail, dann Anruf zu den Sprechzeiten
          </span>
        </a>
      )}
    </div>
  );
}
