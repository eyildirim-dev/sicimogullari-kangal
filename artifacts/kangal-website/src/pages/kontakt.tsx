import { useState, type FormEvent } from "react";
import { MapPin, MessageCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useSendContactMessage } from "@workspace/api-client-react";
import {
  WHATSAPP_AVAILABLE, WHATSAPP_HREF,
  EMAIL,
} from "@/lib/contact";
import { SprechzeitenBox } from "@/components/sprechzeiten-box";
import { dogMountainPortraitPath } from "@/lib/assets";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

export default function Kontakt() {
  useScrollAnimation();
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const mutation = useSendContactMessage();

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = "Bitte geben Sie Ihren Namen an.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Bitte eine gültige E-Mail-Adresse eintragen.";
    if (message.trim().length < 10)
      next.message = "Bitte schreiben Sie eine etwas ausführlichere Nachricht (min. 10 Zeichen).";
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    mutation.mutate(
      {
        data: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          message: message.trim(),
          website: website || undefined,
        },
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setName("");
          setEmail("");
          setPhone("");
          setMessage("");
          setWebsite("");
          setErrors({});
          toast({
            title: "Nachricht gesendet",
            description:
              "Vielen Dank! Eine Bestätigung wurde an Ihre E-Mail-Adresse versendet.",
          });
        },
        onError: (err) => {
          const desc =
            (err as { data?: { error?: string } } | null)?.data?.error ??
            "Bitte versuchen Sie es später noch einmal oder schreiben Sie direkt an " + EMAIL + ".";
          toast({
            title: "Versand fehlgeschlagen",
            description: desc,
            variant: "destructive",
          });
        },
      },
    );
  }

  const isSending = mutation.isPending;

  return (
    <section className="pt-32 md:pt-40 pb-24 md:pb-32 bg-section relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={dogMountainPortraitPath}
          alt=""
          className="w-full h-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]" />
      </div>
      <div className="container relative mx-auto px-4 md:px-8 max-w-6xl">
        <div className="text-center mb-16 animate-on-scroll">
          <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">Kontakt</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Von der Beratung bis hin zur Tiervermittlung stehe ich Ihnen gerne zur Verfügung.
            <br />
            Sie können mich hier kontaktieren. – Ihr Ergün Yildirim
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-2 space-y-6 animate-on-scroll">
            {/* 1. + 2. + 3. – E-Mail riesig, Sprechzeiten, Telefon mit Hinweis */}
            <SprechzeitenBox
              variant="kontakt"
              className="max-w-none"
              testIdPrefix="sprechzeiten-kontakt"
            />

            {/* Standort + WhatsApp als Zusatzkarte */}
            <div className="bg-deep p-6 md:p-8 border border-[#1f1f1f]">
              <h2 className="font-display text-base font-bold text-gold mb-4 tracking-wide uppercase text-xs tracking-[0.25em]">
                Weiteres
              </h2>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="text-gold w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white text-sm">Standort</p>
                    <p className="text-gray-400 text-sm mt-1">
                      Waghäusel-Kirrlach
                      <br />
                      Baden-Württemberg, Deutschland
                    </p>
                    <p className="text-xs text-gray-500 mt-1 italic">
                      Vollständige Anschrift auf direkte Anfrage.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="text-green-400 w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-white text-sm">WhatsApp</p>
                    {WHATSAPP_AVAILABLE ? (
                      <a
                        href={WHATSAPP_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 text-sm mt-1 hover:text-green-400 block"
                        data-testid="link-whatsapp-kontakt"
                      >
                        Direkt schreiben
                      </a>
                    ) : (
                      <span className="text-gray-400 text-sm mt-1 block" data-testid="link-whatsapp-kontakt">
                        Auf Anfrage – bitte zunächst per E-Mail melden
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 animate-on-scroll">
            {submitted ? (
              <div
                className="bg-deep border border-gold/40 p-8 text-center space-y-4"
                data-testid="contact-success"
              >
                <h2 className="font-display text-2xl text-gold">Vielen Dank!</h2>
                <p className="text-gray-300">
                  Ihre Nachricht ist bei mir eingegangen. Eine Bestätigung wurde an Ihre E-Mail-Adresse
                  versendet. Ich melde mich persönlich, sobald es mir möglich ist.
                </p>
                <Button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="bg-gold hover:bg-[#b8943a] text-black font-bold rounded-none"
                  data-testid="button-contact-new"
                >
                  Weitere Nachricht senden
                </Button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400" htmlFor="contact-name">Name</label>
                    <Input
                      id="contact-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ihr vollständiger Name"
                      required
                      autoComplete="name"
                      className="bg-deep border-[#1f1f1f] focus:border-gold rounded-none h-12"
                      data-testid="input-contact-name"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400" data-testid="error-contact-name">{errors.name}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400" htmlFor="contact-email">E-Mail</label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ihre.email@beispiel.de"
                      required
                      autoComplete="email"
                      className="bg-deep border-[#1f1f1f] focus:border-gold rounded-none h-12"
                      data-testid="input-contact-email"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400" data-testid="error-contact-email">{errors.email}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400" htmlFor="contact-phone">Telefon (optional)</label>
                  <Input
                    id="contact-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ihre Telefonnummer"
                    autoComplete="tel"
                    className="bg-deep border-[#1f1f1f] focus:border-gold rounded-none h-12"
                    data-testid="input-contact-phone"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400" htmlFor="contact-message">Nachricht</label>
                  <Textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ihre Nachricht an mich..."
                    required
                    className="bg-deep border-[#1f1f1f] focus:border-gold rounded-none min-h-[150px]"
                    data-testid="input-contact-message"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400" data-testid="error-contact-message">{errors.message}</p>
                  )}
                </div>
                {/* Honeypot - hidden from real users */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-10000px",
                    width: 1,
                    height: 1,
                    overflow: "hidden",
                  }}
                >
                  <label htmlFor="contact-website">Website (bitte leer lassen)</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>
                <p className="text-xs text-gray-500 italic">
                  Mit dem Absenden bestätigen Sie unsere{" "}
                  <a href="/datenschutz" className="text-gold hover:underline">Datenschutzerklärung</a>.
                  Ihre Angaben werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.
                </p>
                <Button
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-gold hover:bg-[#b8943a] text-black font-bold h-14 rounded-none text-lg disabled:opacity-60"
                  data-testid="button-contact-submit"
                >
                  {isSending ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" /> Wird gesendet…
                    </span>
                  ) : (
                    "Nachricht senden"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
