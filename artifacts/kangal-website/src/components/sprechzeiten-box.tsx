import { Mail, Phone, Clock } from "lucide-react";
import {
  EMAIL,
  OFFICE_HOURS,
  OFFICE_HOURS_SHORT,
  PHONE_AVAILABLE,
  PHONE_DISPLAY,
  PHONE_HINT,
  PHONE_HINT_SHORT,
  PHONE_HREF,
} from "@/lib/contact";

type Variant = "hero" | "kontakt";

interface Props {
  variant?: Variant;
  className?: string;
  testIdPrefix?: string;
}

/**
 * Standardised contact block:
 *   1. e-mail (large, gold, prominent)
 *   2. office hours
 *   3. phone with "only during office hours" hint
 *
 * Variants:
 *   - "hero":    compact box for hero / page sections
 *   - "kontakt": larger box for the dedicated contact page
 */
export function SprechzeitenBox({
  variant = "hero",
  className = "",
  testIdPrefix = "sprechzeiten",
}: Props) {
  const isKontakt = variant === "kontakt";

  return (
    <div
      className={[
        "bg-[#0a0a0a]/85 backdrop-blur-sm rounded-md text-left",
        "border border-gold/60 border-l-4 border-l-gold",
        "shadow-[0_0_30px_rgba(201,169,110,0.18)]",
        isKontakt ? "p-6 md:p-8" : "p-5 md:p-6",
        "max-w-md w-full",
        className,
      ].join(" ")}
      data-testid={`${testIdPrefix}-box`}
    >
      {/* 1. E-MAIL – immer ZUERST */}
      <p
        className={[
          "uppercase tracking-[0.25em] text-gold/70",
          isKontakt ? "text-xs" : "text-[10px]",
          "mb-1",
        ].join(" ")}
      >
        Schreiben Sie mir eine E-Mail
      </p>
      <a
        href={`mailto:${EMAIL}`}
        className={[
          "flex items-center gap-2 font-bold text-gold hover:text-gold-bright transition-colors break-all",
          isKontakt
            ? "text-2xl md:text-3xl font-display"
            : "text-base md:text-lg",
        ].join(" ")}
        data-testid={`${testIdPrefix}-email`}
      >
        <Mail size={isKontakt ? 22 : 18} className="shrink-0" />
        <span>{EMAIL}</span>
      </a>
      <p className="text-xs text-gray-400 mt-2 italic">
        Antwort in der Regel innerhalb von 24 Stunden.
      </p>

      <div className="my-4 h-px bg-gold/20" />

      {/* 2. SPRECHZEITEN */}
      <div className="flex items-start gap-2">
        <Clock size={isKontakt ? 18 : 14} className="text-gold mt-0.5 shrink-0" />
        <div className="flex-1">
          <p
            className={[
              "uppercase tracking-[0.25em] text-gold/70",
              isKontakt ? "text-xs" : "text-[10px]",
              "mb-2",
            ].join(" ")}
          >
            Telefonische Beratung
          </p>
          <ul
            className={[
              "space-y-1 text-gray-200",
              isKontakt ? "text-sm" : "text-xs md:text-sm",
            ].join(" ")}
            data-testid={`${testIdPrefix}-hours`}
          >
            {OFFICE_HOURS.map((row) => (
              <li
                key={row.day}
                className="flex justify-between gap-3 leading-relaxed"
              >
                <span className="text-gray-400">{row.day}</span>
                <span className="text-gray-200 text-right">{row.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="my-4 h-px bg-gold/20" />

      {/* 3. TELEFON – mit Hinweis */}
      <div className="flex items-start gap-2">
        <Phone size={isKontakt ? 18 : 14} className="text-gold mt-0.5 shrink-0" />
        <div className="flex-1">
          {PHONE_AVAILABLE ? (
            <a
              href={PHONE_HREF}
              className={[
                "block text-gold hover:text-gold-bright transition-colors font-medium",
                isKontakt ? "text-base md:text-lg" : "text-sm md:text-base",
              ].join(" ")}
              data-testid={`${testIdPrefix}-phone`}
            >
              {PHONE_DISPLAY}
            </a>
          ) : (
            <span
              className={[
                "block text-gray-300",
                isKontakt ? "text-base md:text-lg" : "text-sm md:text-base",
              ].join(" ")}
              data-testid={`${testIdPrefix}-phone`}
            >
              {PHONE_DISPLAY}
            </span>
          )}
          <p className="text-[11px] md:text-xs text-gray-500 italic mt-1">
            ({PHONE_HINT_SHORT})
          </p>
        </div>
      </div>

      {!isKontakt && (
        <p className="sr-only">{`Sprechzeiten: ${OFFICE_HOURS_SHORT}. ${PHONE_HINT}.`}</p>
      )}
    </div>
  );
}
