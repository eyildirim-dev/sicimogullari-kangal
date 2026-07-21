import { useEffect, useState } from "react";
import { Link } from "wouter";
import { CheckCircle, Info, AlertTriangle, RefreshCw } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { EMAIL, OFFICE_HOURS_SHORT, PHONE_DISPLAY, PHONE_HINT_SHORT } from "@/lib/contact";
import { dogPortraitClosePath } from "@/lib/assets";

const QUIZ_QUESTIONS = [
  {
    q: "Wie sieht dein Zuhause aus?",
    options: [
      { text: "Haus mit großem, sicher eingezäuntem Garten", points: 10 },
      { text: "Haus mit kleinem Garten", points: 5 },
      { text: "Wohnung mit Balkon", points: 0 },
      { text: "Wohnung ohne Balkon", points: -5 },
    ],
  },
  {
    q: "Hast du Erfahrung mit großen, eigenständigen Hunden?",
    options: [
      { text: "Ja, ich hatte schon große Herdenschutzhunde", points: 10 },
      { text: "Ja, große Hunde wie Schäferhund oder Labrador", points: 5 },
      { text: "Ja, aber nur kleine Hunde", points: 0 },
      { text: "Nein, das wäre mein erster Hund", points: -5 },
    ],
  },
  {
    q: "Wie viel Zeit kannst du täglich für Bewegung aufbringen?",
    options: [
      { text: "2+ Stunden täglich, ich bin viel draußen", points: 10 },
      { text: "1 – 2 Stunden Spaziergang plus Gartenzeit", points: 5 },
      { text: "30 – 60 Minuten, mehr schaffe ich nicht", points: 0 },
      { text: "Unregelmäßig, je nach Zeit", points: -5 },
    ],
  },
  {
    q: "Lebst du mit Familie oder anderen Tieren zusammen?",
    options: [
      { text: "Ja – Familie, der Kangal wird voll integriert", points: 10 },
      { text: "Alleinstehend, aber viel Besuch", points: 5 },
      { text: "Habe andere Haustiere (Katze, Kleintiere)", points: 0 },
      { text: "Lebe allein, kaum Sozialkontakte", points: -5 },
    ],
  },
  {
    q: "Bist du bereit für einen eigenständigen Schutzhund?",
    options: [
      { text: "Ja, ich respektiere den Kangal und passe mich an", points: 10 },
      { text: "Ja, lernbereit mit Unterstützung des Züchters", points: 5 },
      { text: "Erwarte einen normalen Familienhund, gebe mir aber Mühe", points: 0 },
      { text: "Will einen Wachhund, der einfach gehorcht", points: -5 },
    ],
  },
];

export default function KangalTest() {
  useScrollAnimation();
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    if (!showResult) return;
    setAnimatedScore(0);
    const target = score;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimatedScore(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [showResult, score]);

  const selectAnswer = (points: number) => {
    const newScore = score + points;
    if (currentQ + 1 < QUIZ_QUESTIONS.length) {
      setScore(newScore);
      setCurrentQ(currentQ + 1);
    } else {
      setScore(newScore);
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setShowResult(false);
    setAnimatedScore(0);
  };

  return (
    <section className="pt-32 md:pt-40 pb-24 md:pb-32 bg-deep relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <img src={dogPortraitClosePath} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-deep/80" />
      </div>
      <div className="container relative mx-auto px-4 md:px-8 max-w-3xl">
        <div className="text-center mb-12 animate-on-scroll">
          <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-4 block">
            Selbsteinschätzung
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="gold-text-shimmer">Bist du bereit für einen Kangal?</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            5 ehrliche Fragen. Am Ende erhältst du eine ehrliche Einschätzung – keine Verkaufsmasche.
          </p>
        </div>

        <div className="glass-card p-6 md:p-10 rounded-md animate-on-scroll" data-testid="card-quiz">
          {!showResult ? (
            <>
              <div className="flex gap-1.5 mb-8">
                {QUIZ_QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 transition-all duration-500 ${
                      i <= currentQ ? "bg-gold" : "bg-gold/20"
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-gold tracking-[0.25em] uppercase mb-3">
                Frage {currentQ + 1} von {QUIZ_QUESTIONS.length}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-8 leading-tight" data-testid="text-quiz-question">
                {QUIZ_QUESTIONS[currentQ].q}
              </h3>
              <div className="space-y-3">
                {QUIZ_QUESTIONS[currentQ].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => selectAnswer(opt.points)}
                    className="w-full text-left p-5 border border-gold/30 bg-[#0a0a0a]/60 hover:border-gold hover:bg-gold/10 transition-all duration-300 group flex items-center gap-4"
                    data-testid={`button-quiz-option-${i}`}
                  >
                    <span className="font-display text-gold/60 group-hover:text-gold text-lg shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-gray-200 group-hover:text-white transition-colors">
                      {opt.text}
                    </span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center animate-count-up">
              <p className="text-xs text-gold tracking-[0.25em] uppercase mb-3">Dein Ergebnis</p>
              <p
                className="font-display text-6xl md:text-7xl font-black gold-text-shimmer mb-2"
                data-testid="text-quiz-score"
              >
                {animatedScore}
              </p>
              <p className="text-sm text-gray-400 mb-8 tracking-widest">PUNKTE</p>

              {score >= 25 ? (
                <>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/15 border-2 border-green-400 mb-4">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-bold mb-4 text-green-400">
                    DU BIST BEREIT!
                  </h3>
                  <p className="text-gray-300 mb-8 max-w-md mx-auto leading-relaxed">
                    Du bringst alle wichtigen Voraussetzungen mit. Lass uns über einen Welpen sprechen – ich freue mich auf dich.
                  </p>
                  <a
                    href={`mailto:${EMAIL}?subject=Kangal-Anfrage%20%E2%80%93%20Test%20bestanden&body=Hallo%20Ergün%2C%0A%0Aich%20habe%20den%20Kangal-Test%20mit%20${score}%20Punkten%20bestanden%20und%20interessiere%20mich%20für%20einen%20Welpen.%0A%0AÜber%20mich%3A%0A...%0A%0AViele%20Grüße`}
                    className="inline-block bg-gold hover:bg-[#b8943a] text-black font-bold px-8 py-4 transition-all"
                    data-testid="link-quiz-result-mail"
                  >
                    Jetzt Kontakt aufnehmen
                  </a>
                  <p
                    className="mt-5 text-xs text-gray-400 max-w-md mx-auto leading-relaxed"
                    data-testid="text-office-hours-quiz"
                  >
                    Bevorzugt per E-Mail. Telefonisch erreichbar: {OFFICE_HOURS_SHORT} unter{" "}
                    <span className="text-gold">{PHONE_DISPLAY}</span>{" "}
                    <span className="italic">({PHONE_HINT_SHORT})</span>.
                  </p>
                </>
              ) : score >= 10 ? (
                <>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/15 border-2 border-gold mb-4">
                    <Info className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-bold mb-4 text-gold">
                    NOCH NICHT GANZ
                  </h3>
                  <p className="text-gray-300 mb-8 max-w-md mx-auto leading-relaxed">
                    Du bist auf einem guten Weg, aber noch nicht ganz bereit. Lass uns über deine Situation sprechen – manchmal lassen sich Dinge anpassen.
                  </p>
                  <a
                    href={`mailto:${EMAIL}?subject=Kangal-Beratung%20%E2%80%93%20${score}%20Punkte&body=Hallo%20Ergün%2C%0A%0Aich%20habe%20den%20Kangal-Test%20mit%20${score}%20Punkten%20absolviert%20und%20würde%20gerne%20eine%20Beratung%20bekommen.%0A%0AViele%20Grüße`}
                    className="inline-block bg-gold hover:bg-[#b8943a] text-black font-bold px-8 py-4 transition-all"
                    data-testid="link-quiz-result-mail"
                  >
                    Beratungsgespräch anfragen
                  </a>
                  <p
                    className="mt-5 text-xs text-gray-400 max-w-md mx-auto leading-relaxed"
                    data-testid="text-office-hours-quiz"
                  >
                    Bevorzugt per E-Mail. Telefonisch erreichbar: {OFFICE_HOURS_SHORT} unter{" "}
                    <span className="text-gold">{PHONE_DISPLAY}</span>{" "}
                    <span className="italic">({PHONE_HINT_SHORT})</span>.
                  </p>
                </>
              ) : (
                <>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/15 border-2 border-red-400 mb-4">
                    <AlertTriangle className="w-8 h-8 text-red-400" />
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-bold mb-4 text-red-400">
                    AKTUELL NICHT EMPFOHLEN
                  </h3>
                  <p className="text-gray-300 mb-8 max-w-md mx-auto leading-relaxed">
                    Ein Kangal passt aktuell nicht zu deiner Lebenssituation – und das ist okay. Bitte informiere dich gründlich über die Rasse, bevor du eine Entscheidung triffst.
                  </p>
                  <Link
                    href="/rasse"
                    className="inline-block border border-gold text-gold hover:bg-gold hover:text-black font-bold px-8 py-4 transition-all"
                    data-testid="button-quiz-result-rassehund"
                  >
                    Mehr zur Rasse erfahren
                  </Link>
                </>
              )}

              <button
                onClick={restartQuiz}
                className="mt-8 mx-auto flex items-center gap-2 text-sm text-gray-400 hover:text-gold transition-colors"
                data-testid="button-quiz-restart"
              >
                <RefreshCw size={14} /> Test erneut starten
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
