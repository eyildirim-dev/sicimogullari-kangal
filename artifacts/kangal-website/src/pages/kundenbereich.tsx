import { useEffect, useState, type FormEvent } from "react";
import { Lock, Unlock, Info, Heart, Eye, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { dogCappadociaPath } from "@/lib/assets";

export default function Kundenbereich() {
  useScrollAnimation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = window.sessionStorage.getItem("kangal-customer-auth");
      if (stored === "true") setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (loginUser === "kunde" && loginPass === "kangal2026") {
      setIsLoggedIn(true);
      setLoginError("");
      if (typeof window !== "undefined")
        window.sessionStorage.setItem("kangal-customer-auth", "true");
    } else {
      setLoginError("Benutzername oder Passwort falsch.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginUser("");
    setLoginPass("");
    if (typeof window !== "undefined")
      window.sessionStorage.removeItem("kangal-customer-auth");
  };

  return (
    <section className="pt-32 md:pt-40 pb-24 md:pb-32 bg-deep relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img
          src={dogCappadociaPath}
          alt=""
          className="w-full h-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/85 to-[#0a0a0a]" />
      </div>
      <div className="container relative mx-auto px-4 md:px-8 max-w-3xl">
        <div className="text-center mb-12 animate-on-scroll">
          <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-4 block">
            Vorschau für Welpenkäufer
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">Kundenbereich</h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Hier zeigen wir unseren Welpenkäufern künftig aktuelle Updates, Fotos und Dokumente zu ihrem Welpen.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-gold/80 border border-gold/30 px-3 py-1.5 rounded-sm">
            <Info size={12} /> Aktuell rein illustrative Demo – kein echter Schutzbereich, keine sensiblen Daten.
          </p>
        </div>

        {!isLoggedIn ? (
          <form
            onSubmit={handleLogin}
            className="glass-card p-8 md:p-10 max-w-md mx-auto animate-on-scroll"
            data-testid="form-customer-login"
          >
            <div className="flex flex-col items-center mb-6">
              <div className="w-14 h-14 rounded-full border-2 border-gold flex items-center justify-center mb-4">
                <Lock className="text-gold w-6 h-6" />
              </div>
              <h2 className="font-display text-xl font-bold tracking-wide">Anmelden</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label htmlFor="login-user" className="text-xs text-gray-400 tracking-wider uppercase block mb-2">
                  Benutzername
                </label>
                <Input
                  id="login-user"
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  placeholder="Benutzername"
                  autoComplete="username"
                  className="bg-[#0a0a0a] border-[#1f1f1f] focus:border-gold rounded-none h-11"
                  data-testid="input-login-user"
                />
              </div>
              <div>
                <label htmlFor="login-pass" className="text-xs text-gray-400 tracking-wider uppercase block mb-2">
                  Passwort
                </label>
                <Input
                  id="login-pass"
                  type="password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder="Passwort"
                  autoComplete="current-password"
                  className="bg-[#0a0a0a] border-[#1f1f1f] focus:border-gold rounded-none h-11"
                  data-testid="input-login-pass"
                />
              </div>
              {loginError && (
                <p className="text-red-400 text-sm" data-testid="text-login-error">
                  {loginError}
                </p>
              )}
              <Button
                type="submit"
                className="w-full bg-gold hover:bg-[#b8943a] text-black font-bold h-12 rounded-none"
                data-testid="button-login-submit"
              >
                Anmelden
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-6 text-center leading-relaxed">
              Demo-Zugang: Benutzer <span className="text-gold/80">kunde</span>, Passwort{" "}
              <span className="text-gold/80">kangal2026</span>.
              <br />
              Hinweis: Die Anmeldung erfolgt nur lokal in deinem Browser – es werden keine Daten an einen Server übertragen.
            </p>
          </form>
        ) : (
          <div className="animate-on-scroll" data-testid="panel-customer-area">
            <div className="glass-card p-6 md:p-8 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center">
                  <Unlock className="text-gold w-4 h-4" />
                </div>
                <div>
                  <p className="font-display text-sm tracking-wider">Willkommen im Kundenbereich</p>
                  <p className="text-xs text-gray-400">Eingeloggt als kunde</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-400 hover:text-gold transition-colors"
                data-testid="button-logout"
              >
                Abmelden
              </button>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { icon: Heart, title: "Welpen-Updates", desc: "Aktuelle Bilder & Wachstumsfortschritt deines Welpen." },
                { icon: Eye, title: "Foto-Bereich", desc: "Galerie der Geschwister, Eltern und Aufzucht-Momente." },
                { icon: FileCheck, title: "Downloads", desc: "Ahnentafel, EU-Heimtierausweis, Impfpass-Auszug." },
              ].map((card, i) => (
                <div
                  key={i}
                  className="bg-[#0a0a0a] border border-gold/20 hover:border-gold/60 p-6 transition-colors"
                  data-testid={`card-customer-${i}`}
                >
                  <card.icon className="text-gold w-7 h-7 mb-4" />
                  <h3 className="font-display text-base font-bold mb-2 tracking-wide">{card.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{card.desc}</p>
                  <p className="text-xs text-gold/60 mt-4 italic">Demo-Bereich · individuelle Inhalte folgen</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
