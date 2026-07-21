import { useState, useEffect } from "react";
import { Award, X, ZoomIn, ShieldCheck, Crown, Medal, Sparkles, Trophy, Star } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  // Züchter
  certVdhZuechter2019Path,
  certVdhZuechter2026Path,
  certFciZwingerPath,
  // Pusat
  certPusatDortmundMai2014Path,
  certPusatLudwigshafen2014Path,
  certCacib2014Path,
  certPusatGermanWinner2014Path,
  certPusatLeipzig2014Path,
  certPusatLeipzig2015Path,
  certPusatGermanWinner2015Path,
  // Balkiz
  certBalkizOrtenau2014Path,
  certBalkizKassel2014Path,
  certBalkizAlpensiegerPath,
  certBalkizEuropasieger2016Path,
  // Azat
  certAzatKassel2014Path,
  certAzatAlpensiegerPath,
  // Sivas
  certSivasRlpJugend2015Path,
  certSivasVdhJugendsieger2015Path,
  certSivasGermanWinnerShow2015Path,
  certSivasHerbstJugend2015Path,
  certSivasEuropasieger2016Path,
  certSivasLudwigshafen2016Path,
  certSivasVdhSieger2016Path,
  certSivasBundessieger2016Path,
  certSivasHerbstSieger2016Path,
  // Zeyna
  certZeynaWorldDogShow2017Path,
  certZeynaWeltSieger2018Path,
  certZeynaFruhjahrssieger2018Path,
  // Luna
  certLunaBwSieger2021Path,
  certLunaFruhjahrssieger2022Path,
  certLunaEuropasieger2022Path,
  certLunaGermanWinner2022Path,
  certLunaAlpensieger2023Path,
  // Asya
  certGeneva2023AsyaPath,
  // Nefes
  certDeutscherChampion2025Path,
  certBundessieger2025Path,
  certGermanWinner2024Path,
  certAlpensieger2024Path,
  certBwSieger2024Path,
  certKarlsruhe2024Path,
  // Vitrine & branding
  fotoSiegerehrungPath,
  vitrinePokalePath,
  vitrineTrophaeenPath,
  nefesEuropasiegerPortraitPath,
  rosetteEuropasieger2025Path,
  showJudgeNefes1Path,
  showJudgeNefes2Path,
  brandingGesundheitPath,
  showRingBobPath,
  showRingFciPath,
  vitrineCloseup1Path,
  vitrineCloseup2Path,
} from "@/lib/assets";

type Certificate = {
  id: string;
  src: string;
  badge: string;
  title: string;
  issuer: string;
  date: string;
  refLabel: string;
  refValue: string;
  description: string;
  highlight?: boolean;
  landscape?: boolean;
};

type DogChapter = {
  id: string;
  romanNumeral: string;
  dogName: string;
  sex: "Rüde" | "Hündin";
  vdhNr: string;
  period: string;
  intro: string;
  certs: Certificate[];
};

// =============================================================
// ZÜCHTER-STATUS — Foundation
// =============================================================
const zuechterStatus: Certificate[] = [
  {
    id: "vdh-zuechter-2026",
    src: certVdhZuechter2026Path,
    badge: "VDH 2026 · Aktuell",
    title: "Züchter im VDH 2026",
    issuer: "VDH e.V. · Leif Kopernik & Jörg Bartscherer",
    date: "Jahresurkunde 2026 · jährlich erneut verliehen",
    refLabel: "Rasse",
    refValue: "Kangal",
    description:
      "Die VDH-Züchter-Urkunde wird jedes Jahr neu ausgestellt und ist nur ein Jahr gültig. Wir erhalten sie seit Jahren ununterbrochen – aktuell für 2026 erneut bestätigt. Sie verpflichtet uns auf Standard, Gesundheit und kontrollierte Zuchtbedingungen.",
    highlight: true,
  },
  {
    id: "vdh-zuechter-2019",
    src: certVdhZuechter2019Path,
    badge: "VDH 2019",
    title: "Züchter im VDH 2019",
    issuer: "VDH e.V. · Leif Kopernik",
    date: "Jahresurkunde 2019",
    refLabel: "Rasse",
    refValue: "Anatolischer Hirtenhund",
    description:
      "Eine ältere Jahresurkunde aus 2019 – stellvertretend für die ununterbrochene VDH-Mitgliedschaft. Wir erhalten diese Urkunde seit über einem Jahrzehnt jedes Jahr neu.",
    landscape: true,
  },
  {
    id: "fci-zwinger",
    src: certFciZwingerPath,
    badge: "F.C.I. Zwingerschutz",
    title: "Internationaler Zwingernamenschutz «Sicimoğullari Kangal»",
    issuer: "Fédération Cynologique Internationale · genehmigt durch VDH Dortmund",
    date: "03. November 2016 · zeitlich unbegrenzt",
    refLabel: "F.C.I.-Nummer",
    refValue: "1102/2016",
    description:
      "Internationaler Schutz des Zwingernamens im Répertoire International des Affixes der F.C.I. – die formale Grundlage jeder seriösen Zucht unter VDH-Dach. Einmal verliehen, dauerhaft eingetragen.",
    landscape: true,
  },
];

// =============================================================
// HUND-FÜR-HUND CHRONOLOGISCH
// =============================================================

const pusatChapter: DogChapter = {
  id: "pusat",
  romanNumeral: "II",
  dogName: "PUSAT",
  sex: "Rüde",
  vdhNr: "VDH 12/101R00193",
  period: "2014 – 2015",
  intro:
    "Der Foundation-Rüde der Sicimoğullari-Linie. Mit 6 Spitzen-Bewertungen in zwei Jahren – darunter zwei German-Winner-Titel und eine internationale C.A.C.I.B.-Anwartschaft – legte er das Fundament für alles, was danach kam.",
  certs: [
    {
      id: "pusat-dortmund-mai-2014",
      src: certPusatDortmundMai2014Path,
      badge: "Dortmund Mai 2014 · V1",
      title: "Internationale Ausstellung Dortmund · Mai 2014",
      issuer: "VDH · Westfalenhallen Dortmund",
      date: "09.–11. Mai 2014",
      refLabel: "Tagestitel",
      refValue: "Vorzüglich · Platz 1 · Kat.-Nr. 2074",
      description:
        "Erste grosse internationale Ausstellung von Pusat – Bewertung «Vorzüglich 1» in den Westfalenhallen Dortmund.",
    },
    {
      id: "pusat-ludwigshafen-2014",
      src: certPusatLudwigshafen2014Path,
      badge: "Ludwigshafen 2014",
      title: "Internationale Rassehunde-Ausstellung Ludwigshafen 2014",
      issuer: "VDH-Landesverband Rheinland-Pfalz",
      date: "August 2014",
      refLabel: "Formwertnote",
      refValue: "Vorzüglich",
      description:
        "Internationale Rassehunde-Ausstellung des VDH-Landesverbands Rheinland-Pfalz – Top-Formwert für Pusat.",
    },
    {
      id: "cacib-2014",
      src: certCacib2014Path,
      badge: "C.A.C.I.B. Leipzig 2014",
      title: "Certificat d'Aptitude au Championnat International de Beauté",
      issuer: "F.C.I. · Y. De Clercq, Directeur Exécutif · Ausstellung Leipzig (V.D.H.)",
      date: "23. August 2014",
      refLabel: "Anwartschaft",
      refValue: "C.A.C.I.B. (international)",
      description:
        "Internationale Schönheitsanwartschaft für Rüden auf der FCI-Weltausstellung Leipzig – ausgestellt vom Direktor exécutif der F.C.I. Eine der ranghöchsten Auszeichnungen, die ein Rüde in Europa erhalten kann.",
      highlight: true,
    },
    {
      id: "pusat-german-winner-2014",
      src: certPusatGermanWinner2014Path,
      badge: "German Winner 2014",
      title: "VDH German Winner Show 2014 · Leipzig",
      issuer: "VDH · Leif Kopernik · Hund & Katz Leipziger Messe",
      date: "23. August 2014",
      refLabel: "Titel",
      refValue: "GERMAN WINNER 2014",
      description:
        "Höchster nationaler Show-Titel des VDH-Kalenders – «German Winner 2014» auf der Leipziger Messe. Pusat sicherte ihn am selben Wochenende, an dem er auch die internationale C.A.C.I.B.-Anwartschaft erhielt.",
      highlight: true,
    },
    {
      id: "pusat-leipzig-2014",
      src: certPusatLeipzig2014Path,
      badge: "Leipzig 2014 · V1",
      title: "Internationale Ausstellung Leipzig · 24. August 2014",
      issuer: "VDH · Hund & Katz Leipziger Messe",
      date: "24. August 2014",
      refLabel: "Tagestitel",
      refValue: "Vorzüglich · Platz 1 · Kat.-Nr. 528",
      description:
        "Zweiter Show-Tag in Leipzig: erneut «Vorzüglich 1» – Bestätigung der Form aus dem Vortag.",
    },
    {
      id: "pusat-leipzig-2015",
      src: certPusatLeipzig2015Path,
      badge: "Leipzig 2015 · SG1",
      title: "Internationale Ausstellung Leipzig · 22. August 2015",
      issuer: "VDH · Hund & Katz Leipziger Messe",
      date: "22. August 2015",
      refLabel: "Tagestitel",
      refValue: "Sehr gut · Platz 1 · Kat.-Nr. 254",
      description:
        "Ein Jahr später wieder Leipzig – erneut Platz 1 in seiner Klasse.",
    },
    {
      id: "pusat-german-winner-2015",
      src: certPusatGermanWinner2015Path,
      badge: "German Winner 2015",
      title: "VDH German Winner Show 2015 · Leipzig",
      issuer: "VDH · Leif Kopernik · Hund & Katz Leipziger Messe",
      date: "23. August 2015",
      refLabel: "Titel",
      refValue: "GERMAN WINNER 2015",
      description:
        "Doppel-Coup: Pusat verteidigte seinen «German Winner»-Titel auch 2015. Zwei Jahre in Folge der ranghöchste deutsche Show-Titel.",
      highlight: true,
    },
  ],
};

const balkizChapter: DogChapter = {
  id: "balkiz",
  romanNumeral: "III",
  dogName: "BALKIZ",
  sex: "Hündin",
  vdhNr: "VDH 15/101R00219",
  period: "2014 – 2016",
  intro:
    "Hündin der ersten Show-Generation – mit Erfolgen vom Junior-Sieger Offenburg bis zur VDH-Europasieger-Ausstellung Dortmund 2016. Plus dem trinationalen Alpensieger-Titel.",
  certs: [
    {
      id: "balkiz-ortenau-2014",
      src: certBalkizOrtenau2014Path,
      badge: "Ortenau-Jugend-Sieger 2014",
      title: "Internationale Rassehunde-Ausstellung Offenburg 2014",
      issuer: "VDH · Landesverband Baden-Württemberg",
      date: "16. März 2014",
      refLabel: "Titel",
      refValue: "ORTENAU-JUGEND-SIEGER",
      description:
        "Erster grosser Junior-Titel: «Ortenau-Jugend-Sieger» auf der internationalen Rassehunde-Ausstellung Offenburg.",
      highlight: true,
    },
    {
      id: "balkiz-kassel-2014",
      src: certBalkizKassel2014Path,
      badge: "Kassel 2014 · SG1",
      title: "Internationale Ausstellung Kassel · Dezember 2014",
      issuer: "VDH",
      date: "06. Dezember 2014",
      refLabel: "Tagestitel",
      refValue: "Sehr gut · Platz 1",
      description:
        "Sieg in der Klasse auf der Winter-Ausstellung Kassel – zugleich die erste grosse Schau für die jüngere Generation der Sicimoğullari-Hunde.",
    },
    {
      id: "balkiz-alpensieger",
      src: certBalkizAlpensiegerPath,
      badge: "Alpensieger",
      title: "Alpensieger ÖKV · SKG · VDH · «Balkiz»",
      issuer: "ÖKV · SKG · VDH",
      date: "Trinationale Ausstellung",
      refLabel: "Titel",
      refValue: "ALPENSIEGER",
      description:
        "Trinationaler Titel «Alpensieger» – verliehen gemeinsam von den Dachverbänden Österreich (ÖKV), Schweiz (SKG) und Deutschland (VDH). Eine der angesehensten Auszeichnungen im D-A-CH-Raum.",
      highlight: true,
    },
    {
      id: "balkiz-europasieger-2016",
      src: certBalkizEuropasieger2016Path,
      badge: "Europasieger-Ausstellung 2016 · V1",
      title: "VDH-Europasieger-Ausstellung Dortmund 2016",
      issuer: "FCI · VDH · Leif Kopernik · Westfalenhallen Dortmund",
      date: "06.–08. Mai 2016",
      refLabel: "Tagestitel",
      refValue: "Vorzüglich · Platz 1 · Kat.-Nr. 3418",
      description:
        "Auf der grossen FCI-Europasieger-Ausstellung Dortmund 2016 – Bewertung «Vorzüglich 1» durch einen international anerkannten Zuchtrichter.",
    },
  ],
};

const azatChapter: DogChapter = {
  id: "azat",
  romanNumeral: "IV",
  dogName: "AZAT",
  sex: "Rüde",
  vdhNr: "VDH 12/101R00197",
  period: "2014",
  intro:
    "Rüde der Foundation-Generation. Sieg in Kassel 2014 und der trinationale Alpensieger-Titel als Beleg für die durchgehende Form.",
  certs: [
    {
      id: "azat-kassel-2014",
      src: certAzatKassel2014Path,
      badge: "Kassel 2014 · V1",
      title: "Internationale Ausstellung Kassel · Dezember 2014",
      issuer: "VDH",
      date: "06. Dezember 2014",
      refLabel: "Tagestitel",
      refValue: "Vorzüglich · Platz 1",
      description:
        "Top-Bewertung auf der Winter-Ausstellung Kassel – «Vorzüglich 1» in seiner Klasse.",
    },
    {
      id: "azat-alpensieger",
      src: certAzatAlpensiegerPath,
      badge: "Alpensieger",
      title: "Alpensieger ÖKV · SKG · VDH · «Azat»",
      issuer: "ÖKV · SKG · VDH",
      date: "Trinationale Ausstellung",
      refLabel: "Titel",
      refValue: "ALPENSIEGER",
      description:
        "Trinationaler Titel «Alpensieger» – verliehen von den Dachverbänden Österreich, Schweiz und Deutschland.",
      highlight: true,
    },
  ],
};

const sivasChapter: DogChapter = {
  id: "sivas",
  romanNumeral: "V",
  dogName: "SIVAS",
  sex: "Rüde",
  vdhNr: "VDH 14/101R00220 · KIF-GSB-KAN-0508",
  period: "2015 – 2016",
  intro:
    "Sivas hat in nur zwei Jahren neun grosse Urkunden gesammelt – darunter VDH-Jugendsieger Leipzig, Bundessieger Dortmund und VDH-Sieger Leipzig. Bis zur Saison von Nefes 2024/25 die erfolgreichste Karriere der Linie.",
  certs: [
    {
      id: "sivas-rlp-jugend-2015",
      src: certSivasRlpJugend2015Path,
      badge: "Rheinland-Pfalz-Jugendsieger 2015",
      title: "Rheinland-Pfalz-Jugendsieger Ludwigshafen 2015",
      issuer: "VDH-Landesverband Rheinland-Pfalz",
      date: "8./9. August 2015",
      refLabel: "Titel",
      refValue: "RHEINLAND-PFALZ-JUGENDSIEGER",
      description:
        "Erster grosser Junior-Titel: «Rheinland-Pfalz-Jugendsieger» auf der internationalen Ausstellung Ludwigshafen.",
      highlight: true,
    },
    {
      id: "sivas-vdh-jugendsieger-2015",
      src: certSivasVdhJugendsieger2015Path,
      badge: "VDH-Jugendsieger 2015",
      title: "VDH-Jugendsieger Leipzig 2015",
      issuer: "VDH · Leif Kopernik · Hund & Katz Leipziger Messe",
      date: "22. August 2015",
      refLabel: "Titel",
      refValue: "VDH-JUGENDSIEGER",
      description:
        "Nur zwei Wochen später der nationale Junior-Titel des VDH – «VDH-Jugendsieger 2015» auf der Leipziger Messe.",
      highlight: true,
    },
    {
      id: "sivas-german-winner-show-2015",
      src: certSivasGermanWinnerShow2015Path,
      badge: "German Winner Show 2015 · SG1",
      title: "VDH German Winner Show 2015 · Leipzig",
      issuer: "VDH · Hund & Katz Leipziger Messe",
      date: "23. August 2015",
      refLabel: "Tagestitel",
      refValue: "Sehr gut · Platz 1",
      description:
        "Am Folgetag in der Hauptklasse der German Winner Show – «Sehr gut 1».",
    },
    {
      id: "sivas-herbst-jugend-2015",
      src: certSivasHerbstJugend2015Path,
      badge: "Herbst-Jugendsieger 2015",
      title: "Herbst-Jugendsieger Dortmund 2015",
      issuer: "VDH · Westfalenhallen Dortmund",
      date: "16.–18. Oktober 2015",
      refLabel: "Titel",
      refValue: "HERBST-JUGENDSIEGER",
      description:
        "Dritter Junior-Titel innerhalb von zwei Monaten – «Herbst-Jugendsieger Dortmund» auf der Bundessieger-Ausstellung.",
      highlight: true,
    },
    {
      id: "sivas-europasieger-2016",
      src: certSivasEuropasieger2016Path,
      badge: "Europasieger-Ausstellung 2016 · V1",
      title: "VDH-Europasieger-Ausstellung Dortmund 2016",
      issuer: "FCI · VDH · Leif Kopernik · Westfalenhallen Dortmund",
      date: "06.–08. Mai 2016",
      refLabel: "Tagestitel",
      refValue: "Vorzüglich · Platz 1 · Kat.-Nr. 3414",
      description:
        "Erste Erwachsenen-Saison – sofort «Vorzüglich 1» auf der Europasieger-Ausstellung Dortmund 2016.",
    },
    {
      id: "sivas-ludwigshafen-2016",
      src: certSivasLudwigshafen2016Path,
      badge: "Ludwigshafen 2016 · SG1",
      title: "Internationale Rassehunde-Ausstellung Ludwigshafen 2016",
      issuer: "VDH-Landesverband Rheinland-Pfalz",
      date: "6./7. August 2016",
      refLabel: "Tagestitel",
      refValue: "Sehr gut · Platz 1 · Kat.-Nr. 721",
      description:
        "Erneut die LV-Ausstellung Ludwigshafen – wie schon im Vorjahr Sieg in der Klasse.",
    },
    {
      id: "sivas-vdh-sieger-2016",
      src: certSivasVdhSieger2016Path,
      badge: "VDH-Sieger Leipzig 2016",
      title: "VDH-Sieger Leipzig 2016",
      issuer: "VDH · Leif Kopernik · Hund & Katz Leipziger Messe",
      date: "20. August 2016",
      refLabel: "Titel",
      refValue: "VDH-SIEGER LEIPZIG 2016",
      description:
        "Erster grosser Erwachsenen-Titel: «VDH-Sieger Leipzig 2016» auf der Internationalen Ausstellung der Leipziger Messe.",
      highlight: true,
    },
    {
      id: "sivas-bundessieger-2016",
      src: certSivasBundessieger2016Path,
      badge: "Bundessieger 2016",
      title: "VDH Bundessieger-Ausstellung Dortmund 2016",
      issuer: "VDH · Leif Kopernik · Westfalenhallen Dortmund",
      date: "14.–16. Oktober 2016",
      refLabel: "Titel",
      refValue: "BUNDESSIEGER 2016",
      description:
        "Höhepunkt seiner Karriere: Titel «Bundessieger 2016» auf der grössten VDH-Ausstellung Deutschlands. Damit etabliert sich Sivas als nationale Spitze.",
      highlight: true,
    },
    {
      id: "sivas-herbst-sieger-2016",
      src: certSivasHerbstSieger2016Path,
      badge: "Herbst-Sieger Dortmund 2016",
      title: "Herbst-Sieger Dortmund 2016",
      issuer: "VDH · Leif Kopernik · Westfalenhallen Dortmund",
      date: "14.–16. Oktober 2016",
      refLabel: "Titel",
      refValue: "HERBST-SIEGER DORTMUND",
      description:
        "Am selben Wochenende ein zweiter Titel: «Herbst-Sieger Dortmund 2016» – Doppel-Krönung der Saison.",
      highlight: true,
    },
  ],
};

const zeynaChapter: DogChapter = {
  id: "zeyna",
  romanNumeral: "VI",
  dogName: "ZEYNA",
  sex: "Hündin",
  vdhNr: "VDH 17/101R00232",
  period: "2017 – 2018",
  intro:
    "Drei Saisons, drei Spitzentitel – darunter das VDH-Junior-Certificate auf der World Dog Show Leipzig 2017 und der Welt-Sieger-Titel 2018 in Worms.",
  certs: [
    {
      id: "zeyna-wds-2017",
      src: certZeynaWorldDogShow2017Path,
      badge: "World Dog Show 2017 · VDH-Junior-Cert",
      title: "World Dog Show Leipzig 2017 · «Zeyna»",
      issuer: "FCI · VDH · Eukanuba · Richter Guido Schäfer (DEU)",
      date: "9.–12. November 2017",
      refLabel: "Titel",
      refValue: "Excellent · Platz 1 · VDH-JUNIOR-CERTIFICATE",
      description:
        "Auf der weltweit höchsten FCI-Bühne – der World Dog Show 2017 in Leipzig: Bewertung «Excellent» mit Platz 1 in der Intermediate-Klasse plus VDH-Junior-Certificate.",
      highlight: true,
    },
    {
      id: "zeyna-welt-sieger-2018",
      src: certZeynaWeltSieger2018Path,
      badge: "Welt Sieger 2018",
      title: "VDH Welt-Sieger 2018 · Worms",
      issuer: "VDH",
      date: "22. April 2018",
      refLabel: "Titel",
      refValue: "WELT SIEGER 2018",
      description:
        "Höchster Welt-Titel des VDH-Show-Kalenders 2018 – «Welt Sieger» bei der Internationalen Ausstellung Worms.",
      highlight: true,
    },
    {
      id: "zeyna-fruhjahrssieger-2018",
      src: certZeynaFruhjahrssieger2018Path,
      badge: "VDH-Frühjahrssieger 2018",
      title: "VDH-Frühjahrssieger Dortmund 2018",
      issuer: "VDH · Leif Kopernik · Westfalenhallen Dortmund",
      date: "11.–13. Mai 2018",
      refLabel: "Titel",
      refValue: "VDH-FRÜHJAHRSSIEGER",
      description:
        "Drei Wochen nach dem Welt-Sieger-Titel der nächste grosse Wurf: «VDH-Frühjahrssieger 2018» auf der Internationalen Ausstellung Dortmund.",
      highlight: true,
    },
  ],
};

const lunaChapter: DogChapter = {
  id: "luna",
  romanNumeral: "VII",
  dogName: "LUNA von Sicimoğullari Kangal",
  sex: "Hündin",
  vdhNr: "VDH 21/101R00264",
  period: "2021 – 2023",
  intro:
    "Erste Hündin, die unter dem Zwingernamen «von Sicimoğullari Kangal» eingetragen wurde. Fünf grosse Titel in drei Saisons – mit dem Doppel «German Winner + BOB» Neuss 2022 als Krönung.",
  certs: [
    {
      id: "luna-bw-sieger-2021",
      src: certLunaBwSieger2021Path,
      badge: "Sieger Baden-Württemberg 2021",
      title: "Sieger Baden-Württemberg 2021",
      issuer: "VDH-Landesverband Baden-Württemberg",
      date: "13. November 2021",
      refLabel: "Titel",
      refValue: "SIEGER BADEN-WÜRTTEMBERG",
      description:
        "Erster grosser Erwachsenen-Titel: «Sieger Baden-Württemberg 2021» – verliehen durch den Heimat-Landesverband.",
      highlight: true,
    },
    {
      id: "luna-fruhjahrssieger-2022",
      src: certLunaFruhjahrssieger2022Path,
      badge: "Frühjahrssieger 2022 · Platz 1",
      title: "VDH-Frühjahrssieger-Ausstellung Dortmund 2022",
      issuer: "VDH · Richter Vija Klucniece (LV)",
      date: "27.–29. Mai 2022",
      refLabel: "Tagestitel",
      refValue: "Sehr gut · Platz 1 · Offene Klasse",
      description:
        "Sieg in der Offenen Klasse Hündin auf der Frühjahrssieger-Ausstellung Dortmund – Richterin Vija Klucniece (LV).",
    },
    {
      id: "luna-europasieger-2022",
      src: certLunaEuropasieger2022Path,
      badge: "Europasieger-Ausstellung 2022 · Platz 1",
      title: "VDH-Europasieger-Ausstellung Dortmund 2022",
      issuer: "VDH · Richterin Elina Haapaniemi (FIN)",
      date: "27.–29. Mai 2022",
      refLabel: "Tagestitel",
      refValue: "Sehr gut · Platz 1 · Offene Klasse",
      description:
        "Am selben Wochenende auch die Europasieger-Ausstellung – wieder Platz 1, diesmal unter Richterin Elina Haapaniemi aus Finnland.",
    },
    {
      id: "luna-german-winner-2022",
      src: certLunaGermanWinner2022Path,
      badge: "German Winner 2022 · BOB",
      title: "German Winner Show 2022 · Neuss",
      issuer: "VDH · Richterin Hassi Assenmacher-Feyel (DE)",
      date: "10. Juli 2022",
      refLabel: "Titel",
      refValue: "Vorzüglich · Platz 1 · GERMAN WINNER · BOB",
      description:
        "Krönung der Saison: «German Winner 2022» und «Best of Breed» auf der German Winner Show in Neuss – die zweite German-Winner-Trophäe der Linie nach Pusat 2014/2015.",
      highlight: true,
    },
    {
      id: "luna-alpensieger-2023",
      src: certLunaAlpensieger2023Path,
      badge: "Alpensieger 2023",
      title: "Alpensieger Offenburg 2023",
      issuer: "ÖKV · SKG · VDH · Offenburg",
      date: "11./12. März 2023",
      refLabel: "Titel",
      refValue: "ALPENSIEGER",
      description:
        "Trinationaler Titel «Alpensieger» auf der Doppelausstellung Offenburg 2023 – verliehen von den Dachverbänden Österreich, Schweiz und Deutschland.",
      highlight: true,
    },
  ],
};

const asyaChapter: DogChapter = {
  id: "asya",
  romanNumeral: "VIII",
  dogName: "ASYA von Sicimoğullari",
  sex: "Hündin",
  vdhNr: "KIF-GSB-KAN-1797",
  period: "2023",
  intro:
    "Junior-Hündin der Linie – mit der weltweit höchsten Junior-Auszeichnung auf der World Dog Show Geneva 2023.",
  certs: [
    {
      id: "geneva-2023-asya",
      src: certGeneva2023AsyaPath,
      badge: "Junior World Winner 2023",
      title: "World Dog Show Geneva 2023 · «Asya»",
      issuer: "FCI · SKG · SCS · Richter Cristian Stefanescu (RO)",
      date: "26. August 2023",
      refLabel: "Reg.-Nr.",
      refValue: "KIF-GSB-KAN-1797 · Cat. 8418",
      description:
        "Weltweit höchste Junior-Auszeichnung: «Junior World Winner» auf der World Dog Show Geneva 2023, dazu BOB, BOS, R.CAC Junior und FCI-CACIB-J – Bewertung «Excellent».",
      highlight: true,
    },
  ],
};

const nefesChapter: DogChapter = {
  id: "nefes",
  romanNumeral: "IX",
  dogName: "NEFES",
  sex: "Hündin",
  vdhNr: "VDH 24/101R00281",
  period: "2024 – 2026",
  intro:
    "Die aktuelle Champion-Hündin der Sicimoğullari-Linie. Sieben grosse Titel in zwei Saisons – darunter Europasieger Dortmund 2025, Deutscher Champion (VDH) und die Crufts-Qualifikation in Birmingham.",
  certs: [
    {
      id: "europasieger-2025",
      src: rosetteEuropasieger2025Path,
      badge: "Europasieger 2025",
      title: "Europasieger-Ausstellung Dortmund 2025 · «Nefes»",
      issuer: "VDH · Europasieger-Ausstellung · Agria Tierversicherung",
      date: "Dortmund 2025",
      refLabel: "Titel",
      refValue: "EUROPASIEGER 2025",
      description:
        "Höchste internationale Auszeichnung der Europasieger-Ausstellung Dortmund 2025 – einer der bedeutendsten FCI-Wettbewerbe Europas. Original-Rosette aus der Vitrine.",
      highlight: true,
    },
    {
      id: "deutscher-champion-2025",
      src: certDeutscherChampion2025Path,
      badge: "Deutscher Champion (VDH)",
      title: "Deutscher Champion (VDH) · «Nefes»",
      issuer: "VDH e.V. · Leif Kopernik · Dortmund",
      date: "13. November 2025",
      refLabel: "ZB-Nr.",
      refValue: "VDH 24/101R00281",
      description:
        "Höchster nationaler Schönheitstitel des VDH – berechtigt zum Start in der Championklasse. Eine Auszeichnung für die durchgehend hervorragenden Bewertungen unserer Hündin Nefes.",
      highlight: true,
    },
    {
      id: "bundessieger-2025",
      src: certBundessieger2025Path,
      badge: "Bundessieger 2025",
      title: "VDH Bundessieger-Ausstellung Dortmund 2025",
      issuer: "VDH · Richter Péter Harsányi (HU)",
      date: "Dortmund 2025",
      refLabel: "Tagestitel",
      refValue: "Vorzüglich · Platz 2 · Bundessieger · Crufts Qualification",
      description:
        "Titel «Bundessieger 2025» auf der grössten VDH-Ausstellung Deutschlands – inklusive Crufts-Qualifikation für die weltweit prestigeträchtigste Hundeshow in Birmingham.",
    },
    {
      id: "german-winner-2024",
      src: certGermanWinner2024Path,
      badge: "German Winner 2024",
      title: "VDH German Winner Show 2024",
      issuer: "VDH · Richter Svante Frisk (SE)",
      date: "2024",
      refLabel: "Tagestitel",
      refValue: "Vorzüglich · Platz 1 · BOB · BOS · GERMAN WINNER · CAC",
      description:
        "Prestigeträchtiger «German Winner»-Titel mit Best of Breed (BOB) und Best of Sex (BOS) – die internationale Spitzenanwartschaft des VDH-Kalenders.",
    },
    {
      id: "alpensieger-2024",
      src: certAlpensieger2024Path,
      badge: "Alpensieger 2024",
      title: "Alpensieger ÖKV · SKG · VDH",
      issuer: "ÖKV · SKG · VDH · Leif Kopernik",
      date: "Karlsruhe · 28. September 2024",
      refLabel: "Titel",
      refValue: "ALPENSIEGER",
      description:
        "Trinationale Anerkennung von Österreich, Schweiz und Deutschland – einer der angesehensten Titel im D-A-CH-Raum.",
    },
    {
      id: "bw-sieger-2024",
      src: certBwSieger2024Path,
      badge: "BW-Sieger 2024",
      title: "Sieger Baden-Württemberg",
      issuer: "Landesverband Baden-Württemberg · VDH",
      date: "Karlsruhe · 28. September 2024",
      refLabel: "Titel",
      refValue: "SIEGER BADEN-WÜRTTEMBERG",
      description:
        "Landessieger-Titel der Internationalen Rassehunde-Ausstellung Karlsruhe – verliehen durch den Heimat-Landesverband.",
    },
    {
      id: "karlsruhe-2024",
      src: certKarlsruhe2024Path,
      badge: "Karlsruhe 2024 · Multi-Titel",
      title: "Internationale Rassehunde-Ausstellung Karlsruhe",
      issuer: "Landesverband BW · Richter Elisabeth Feuz (CH)",
      date: "Karlsruhe · 28. September 2024",
      refLabel: "Tagestitel",
      refValue: "V · Platz 1 · FCI-CACIB · Anw. Dt. Ch. VDH · CAC · BOB · BOS",
      description:
        "Komplette Tagesurkunde der Rassehunde-Ausstellung Karlsruhe mit FCI-CACIB-Anwartschaft, deutscher Champion-Anwartschaft sowie BOB & BOS – die Grundlage für Alpensieger und Baden-Württemberg-Sieger an einem Tag.",
    },
  ],
};

const dogChapters: DogChapter[] = [
  pusatChapter,
  balkizChapter,
  azatChapter,
  sivasChapter,
  zeynaChapter,
  lunaChapter,
  asyaChapter,
  nefesChapter,
];

const totalCertCount =
  zuechterStatus.length + dogChapters.reduce((sum, c) => sum + c.certs.length, 0);

// =============================================================
// COMPONENTS
// =============================================================

function CertCard({ cert, onZoom }: { cert: Certificate; onZoom: (c: Certificate) => void }) {
  return (
    <article
      className={`group animate-on-scroll bg-black/40 border transition-colors duration-500 flex flex-col ${
        cert.highlight
          ? "border-gold/50 shadow-[0_0_40px_rgba(201,169,110,0.08)]"
          : "border-[#1f1f1f] hover:border-gold/40"
      }`}
      data-testid={`cert-card-${cert.id}`}
    >
      <button
        type="button"
        onClick={() => onZoom(cert)}
        className={`relative ${cert.landscape ? "aspect-[4/3]" : "aspect-[3/4]"} overflow-hidden bg-[#0d0d0d] cursor-zoom-in`}
        aria-label={`${cert.title} vergrössern`}
        data-testid={`cert-zoom-${cert.id}`}
      >
        <img
          src={cert.src}
          alt={cert.title}
          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm border border-gold/30 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <ZoomIn className="w-4 h-4 text-gold" />
        </div>
        <div className="absolute top-3 left-3 bg-gold/95 text-black text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 max-w-[80%]">
          {cert.badge}
        </div>
        {cert.highlight && (
          <div className="absolute bottom-3 right-3 bg-black/85 backdrop-blur-sm border border-gold/40 rounded-full px-3 py-1 flex items-center gap-1.5 opacity-90">
            <Star className="w-3 h-3 text-gold fill-gold" />
            <span className="text-gold text-[9px] font-semibold tracking-widest uppercase">Titel</span>
          </div>
        )}
      </button>
      <div className="p-5 md:p-6 flex flex-col gap-3 flex-1">
        <h3 className="font-display text-base md:text-lg leading-snug text-white">{cert.title}</h3>
        <p className="text-xs text-gray-400 leading-relaxed">{cert.description}</p>
        <dl className="mt-auto pt-4 border-t border-[#1f1f1f] grid grid-cols-1 gap-2 text-[11px]">
          <div className="flex justify-between gap-3">
            <dt className="text-gray-500 uppercase tracking-wider shrink-0">Aussteller</dt>
            <dd className="text-gray-300 text-right">{cert.issuer}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-gray-500 uppercase tracking-wider shrink-0">Datum</dt>
            <dd className="text-gold text-right font-medium">{cert.date}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-gray-500 uppercase tracking-wider shrink-0">{cert.refLabel}</dt>
            <dd className="text-gray-300 text-right font-mono text-[10px] leading-snug">
              {cert.refValue}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

function CategoryHeader({
  Icon,
  eyebrow,
  title,
  subtitle,
}: {
  Icon: typeof Award;
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="text-center mb-8 animate-on-scroll">
      <div className="inline-flex items-center gap-3 mb-3">
        <span className="h-px w-8 bg-gold/40" />
        <Icon className="w-5 h-5 text-gold" />
        <span className="h-px w-8 bg-gold/40" />
      </div>
      <span className="text-gold tracking-[0.3em] text-xs font-semibold uppercase mb-3 block">
        {eyebrow}
      </span>
      <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">{title}</h3>
      <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

function DogIntroBar({ chapter }: { chapter: DogChapter }) {
  const titleCount = chapter.certs.filter((c) => c.highlight).length;
  return (
    <div
      className="max-w-3xl mx-auto mb-10 bg-gradient-to-r from-black/60 via-black/40 to-black/60 border border-gold/20 px-5 md:px-7 py-4 md:py-5 animate-on-scroll"
      data-testid={`dog-intro-${chapter.id}`}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 text-center md:text-left">
        <div>
          <div className="text-[9px] tracking-[0.25em] uppercase text-gray-500 mb-0.5">
            VDH-Nr.
          </div>
          <div className="font-mono text-[11px] md:text-xs text-gray-200 leading-tight">
            {chapter.vdhNr}
          </div>
        </div>
        <div>
          <div className="text-[9px] tracking-[0.25em] uppercase text-gray-500 mb-0.5">
            Geschlecht
          </div>
          <div className="text-xs md:text-sm text-gray-200">{chapter.sex}</div>
        </div>
        <div>
          <div className="text-[9px] tracking-[0.25em] uppercase text-gray-500 mb-0.5">
            Show-Periode
          </div>
          <div className="text-xs md:text-sm text-gold font-medium">{chapter.period}</div>
        </div>
        <div>
          <div className="text-[9px] tracking-[0.25em] uppercase text-gray-500 mb-0.5">
            Top-Titel
          </div>
          <div className="text-xs md:text-sm text-gold font-bold">
            {titleCount} × <span className="text-[10px] uppercase tracking-wider">Sieger</span>
          </div>
        </div>
      </div>
    </div>
  );
}

type GalleryPhoto = {
  src: string;
  alt: string;
  eyebrow: string;
  caption: string;
};

function PhotoGallerySection({
  eyebrow,
  title,
  subtitle,
  photos,
  testid,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  photos: GalleryPhoto[];
  testid: string;
}) {
  return (
    <div
      className="border-t border-[#1f1f1f] pt-16 mb-20"
      data-testid={testid}
    >
      <div className="text-center mb-8 animate-on-scroll">
        <div className="inline-flex items-center gap-3 mb-3">
          <span className="h-px w-8 bg-gold/40" />
          <Sparkles className="w-5 h-5 text-gold" />
          <span className="h-px w-8 bg-gold/40" />
        </div>
        <span className="text-gold tracking-[0.3em] text-xs font-semibold uppercase mb-3 block">
          {eyebrow}
        </span>
        <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">{title}</h3>
        <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {photos.map((photo, i) => (
          <div
            key={i}
            className="relative aspect-[4/3] overflow-hidden border border-gold/30 group animate-on-scroll bg-[#0d0d0d]"
            data-testid={`${testid}-photo-${i}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="text-gold tracking-widest text-[10px] font-semibold uppercase mb-2 block">
                {photo.eyebrow}
              </span>
              <p className="text-white font-display text-base md:text-xl leading-snug">
                {photo.caption}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DogChapterSection({
  chapter,
  onZoom,
}: {
  chapter: DogChapter;
  onZoom: (c: Certificate) => void;
}) {
  return (
    <div
      className="border-t border-[#1f1f1f] pt-16 mb-20"
      data-testid={`section-dog-${chapter.id}`}
    >
      <CategoryHeader
        Icon={Crown}
        eyebrow={`Kapitel ${chapter.romanNumeral} · ${chapter.dogName}`}
        title={`${chapter.dogName} · ${chapter.period}`}
        subtitle={chapter.intro}
      />
      <DogIntroBar chapter={chapter} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {chapter.certs.map((cert) => (
          <CertCard key={cert.id} cert={cert} onZoom={onZoom} />
        ))}
      </div>
    </div>
  );
}

export default function Auszeichnungen() {
  useScrollAnimation();
  const [zoomed, setZoomed] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [zoomed]);

  return (
    <section className="pt-32 md:pt-40 pb-24 md:pb-32 bg-section relative overflow-hidden">
      {/* Subtle background trophy showcase */}
      <div
        className="absolute inset-x-0 top-0 h-[600px] md:h-[800px] pointer-events-none opacity-[0.07]"
        aria-hidden="true"
      >
        <img src={vitrinePokalePath} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-section" />
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-gold tracking-[0.25em] text-xs font-semibold uppercase mb-4 block">
            Anerkannt & Zertifiziert
          </span>
          <h1 className="font-display text-3xl md:text-5xl font-bold mb-4">Auszeichnungen & VDH</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Über zwölf Jahre dokumentierte Show- und Zucht-Erfolge unter dem Dach von VDH und FCI.
            Jede der {totalCertCount} Urkunden auf dieser Seite ist ein Original-Scan – Hund für
            Hund, chronologisch geordnet.
          </p>
        </div>

        {/* Achievements at a glance */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mb-16 max-w-5xl mx-auto">
          {[
            { value: `${totalCertCount}+`, label: "Original-Urkunden" },
            { value: `${dogChapters.length}`, label: "Champions in der Linie" },
            { value: "2014–2026", label: "Show-Erfolge" },
            { value: "F.C.I. 2016", label: "Zwingerschutz" },
          ].map((stat, i) => (
            <div
              key={i}
              className="border border-[#1f1f1f] bg-black/40 p-4 md:p-5 text-center animate-on-scroll"
            >
              <div className="font-display text-2xl md:text-3xl text-gold font-bold mb-1">
                {stat.value}
              </div>
              <div className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wider leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Trophy showcase / Vitrine */}
        <div className="mb-20" data-testid="section-vitrine">
          <div className="text-center mb-8 animate-on-scroll">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-gold/40" />
              <Trophy className="w-5 h-5 text-gold" />
              <span className="h-px w-8 bg-gold/40" />
            </div>
            <span className="text-gold tracking-[0.3em] text-xs font-semibold uppercase mb-3 block">
              Die Vitrine
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Originale Pokale, Rosetten & Medaillen
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Was hier steht, ist nicht die Erinnerung an einen einzigen guten Tag – sondern das
              greifbare Ergebnis von zwei Jahrzehnten ernsthafter Zucht- und Ausstellungsarbeit.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div
              className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden border border-gold/30 group animate-on-scroll"
              data-testid="img-vitrine-pokale"
            >
              <img
                src={vitrinePokalePath}
                alt="Pokal-Vitrine mit German Winner 2022, Europa Veteranen Sieger 2025, BOB Dortmund 2025 Rosetten"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="inline-flex items-center gap-2 mb-2">
                  <Medal className="w-4 h-4 text-gold" />
                  <span className="text-gold text-[10px] tracking-[0.3em] uppercase font-semibold">
                    Rosetten & Bänder
                  </span>
                </div>
                <p className="text-white font-display text-base md:text-xl leading-snug">
                  German Winner 2022 · Europa Veteranen Sieger 2025 · Best of Breed Dortmund 2025
                </p>
              </div>
            </div>
            <div
              className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden border border-gold/30 group animate-on-scroll"
              data-testid="img-vitrine-trophaeen"
            >
              <img
                src={vitrineTrophaeenPath}
                alt="Trophäen-Vitrine mit Sicimogullari-Nameplate, Pokalen Leipzig 2016 bis Dortmund 2026 und VDH-Zwingerschildern"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="inline-flex items-center gap-2 mb-2">
                  <Trophy className="w-4 h-4 text-gold" />
                  <span className="text-gold text-[10px] tracking-[0.3em] uppercase font-semibold">
                    Pokale & Zwingerschilder
                  </span>
                </div>
                <p className="text-white font-display text-base md:text-xl leading-snug">
                  «Sicimogullari» – von Leipzig 2016 bis Dortmund 2026
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Show-Ring photos with judges */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-20">
          <div
            className="relative aspect-[4/3] overflow-hidden border border-[#1f1f1f] group animate-on-scroll"
            data-testid="img-show-judge-1"
          >
            <img
              src={showJudgeNefes2Path}
              alt="Ergün Yildirim mit Nefes und VDH-Richter im Show-Ring"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="text-gold tracking-widest text-xs font-semibold uppercase mb-2 block">
                Im Show-Ring
              </span>
              <p className="text-white font-display text-lg md:text-xl">
                «Nefes» mit dem internationalen Richter – Best of Breed
              </p>
            </div>
          </div>
          <div
            className="relative aspect-[4/3] overflow-hidden border border-[#1f1f1f] group animate-on-scroll"
            data-testid="img-show-judge-2"
          >
            <img
              src={showJudgeNefes1Path}
              alt="Ergün Yildirim mit Nefes und Richter bei der Siegerehrung"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <span className="text-gold tracking-widest text-xs font-semibold uppercase mb-2 block">
                Best of Breed
              </span>
              <p className="text-white font-display text-lg md:text-xl">
                Übergabe der Best-of-Breed-Rosette durch den Richter
              </p>
            </div>
          </div>
        </div>

        {/* KAPITEL I · Züchter-Status */}
        <div className="border-t border-[#1f1f1f] pt-16 mb-20" data-testid="section-zuechter-status">
          <CategoryHeader
            Icon={ShieldCheck}
            eyebrow="Kapitel I · Züchter-Status"
            title="VDH & FCI – die formale Grundlage"
            subtitle="Die VDH-Züchter-Urkunde wird jedes Jahr neu ausgestellt – wir erhalten sie ununterbrochen, hier die aktuellste für 2026 plus eine ältere von 2019 als Beleg für die Kontinuität. Dazu der zeitlich unbegrenzte F.C.I.-Zwingerschutz von 2016."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {zuechterStatus.map((cert) => (
              <CertCard key={cert.id} cert={cert} onZoom={setZoomed} />
            ))}
          </div>
        </div>

        {/* Übersichts-Banner: Story-Bogen */}
        <div className="border-t border-[#1f1f1f] pt-16 mb-16 animate-on-scroll">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-gold/40" />
              <Sparkles className="w-5 h-5 text-gold" />
              <span className="h-px w-8 bg-gold/40" />
            </div>
            <span className="text-gold tracking-[0.3em] text-xs font-semibold uppercase mb-3 block">
              Die Champion-Linie
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">
              Acht Champions, zwölf Jahre, eine Linie
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
              Von Pusats erstem German Winner 2014 bis zu Nefes' Europasieger Dortmund 2025 – jeder
              Hund unten hat seine eigenen Original-Urkunden. Hund für Hund, Show für Show.
            </p>
          </div>
          <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {dogChapters.map((c) => {
              const titleCount = c.certs.filter((cc) => cc.highlight).length;
              return (
                <a
                  key={c.id}
                  href={`#dog-${c.id}`}
                  className="group block border border-[#1f1f1f] hover:border-gold/50 bg-black/30 px-3 py-3 text-center transition-colors"
                  data-testid={`linkpill-${c.id}`}
                >
                  <div className="font-display text-sm md:text-base text-gold leading-tight truncate group-hover:text-white transition-colors">
                    {c.dogName.split(" ")[0]}
                  </div>
                  <div className="text-[9px] tracking-wider text-gray-500 uppercase mt-1">
                    {c.period}
                  </div>
                  <div className="text-[10px] text-gray-400 mt-1">{titleCount} Titel</div>
                </a>
              );
            })}
          </div>
        </div>

        {/* KAPITEL II–IX · Hund-für-Hund chronologisch */}
        {dogChapters.map((chapter) => (
          <div key={chapter.id}>
            {chapter.id === "zeyna" && (
              <PhotoGallerySection
                eyebrow="Galerie · Im Show-Ring"
                title="Show-Ring-Momente · 2014 – 2025"
                subtitle="Über zehn Jahre stehen die Sicimoğullari-Hunde regelmässig auf den grossen FCI- und VDH-Bühnen. Ein paar Bilder aus dem Ring – mit Richtern, Rosetten und Best-of-Breed-Bändern."
                photos={[
                  {
                    src: showRingBobPath,
                    alt: "Sicimoğullari-Kangal mit Richter im Show-Ring – Best of Breed Rosette",
                    eyebrow: "Best of Breed",
                    caption: "Vergabe der BOB-Rosette durch den internationalen Richter im Ring",
                  },
                  {
                    src: showRingFciPath,
                    alt: "FCI-Show-Ring – Sicimoğullari-Kangal in voller Aufstellung",
                    eyebrow: "FCI · Internationaler Ring",
                    caption: "Volle Aufstellung im FCI-Ring – Sicimoğullari im Wettbewerb",
                  },
                ]}
                testid="gallery-show-ring"
              />
            )}
            {chapter.id === "asya" && (
              <PhotoGallerySection
                eyebrow="Galerie · Vitrine im Detail"
                title="Pokale, Rosetten & Bänder aus der Nähe"
                subtitle="Originale aus zwölf Jahren Show-Karriere – aufgenommen direkt in der Vitrine im Zwinger Sicimoğullari Kangal."
                photos={[
                  {
                    src: vitrineCloseup1Path,
                    alt: "Vitrine-Detail mit Pokalen und Rosetten der Sicimoğullari-Linie",
                    eyebrow: "Vitrine-Detail",
                    caption: "Pokale aus Leipzig, Dortmund und Karlsruhe – Spitzentitel-Linie",
                  },
                  {
                    src: vitrineCloseup2Path,
                    alt: "Vitrine-Detail mit Rosetten und Bändern der Sicimoğullari-Linie",
                    eyebrow: "Rosetten & Bänder",
                    caption: "Best-of-Breed- und Sieger-Rosetten aus mehreren Saisons",
                  },
                ]}
                testid="gallery-vitrine-detail"
              />
            )}
            <div id={`dog-${chapter.id}`} className="scroll-mt-24">
            {chapter.id === "nefes" ? (
              <div
                className="border-t border-[#1f1f1f] pt-16 mb-20"
                data-testid={`section-dog-${chapter.id}`}
              >
                <CategoryHeader
                  Icon={Crown}
                  eyebrow={`Kapitel ${chapter.romanNumeral} · ${chapter.dogName}`}
                  title={`${chapter.dogName} · ${chapter.period}`}
                  subtitle={chapter.intro}
                />
                <DogIntroBar chapter={chapter} />

                {/* Hero showcase: Nefes Europasieger Studio Portrait */}
                <div
                  className="relative overflow-hidden border border-gold/40 mb-6 animate-on-scroll group bg-[#1a0f08]"
                  data-testid="img-nefes-europasieger-portrait"
                >
                  <img
                    src={nefesEuropasiegerPortraitPath}
                    alt="Europasieger 2025 – Nefes Sicimoğullari Kangal Studio-Portrait"
                    className="w-full h-[400px] md:h-[600px] object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Siegerehrung photo */}
                <div
                  className="relative overflow-hidden border border-gold/30 mb-10 animate-on-scroll group"
                  data-testid="foto-siegerehrung"
                >
                  <img
                    src={fotoSiegerehrungPath}
                    alt="Siegerehrung – Ergün Yildirim mit Medaille"
                    className="w-full h-[300px] md:h-[420px] object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                    <div className="inline-flex items-center gap-2 mb-3">
                      <Medal className="w-4 h-4 text-gold" />
                      <span className="text-gold text-[10px] tracking-[0.3em] uppercase font-semibold">
                        Siegerehrung
                      </span>
                    </div>
                    <p className="text-white font-display text-xl md:text-3xl max-w-2xl leading-snug">
                      Über zwei Jahrzehnte Hingabe – endlich auf dem Treppchen.
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {chapter.certs.map((cert) => (
                    <CertCard key={cert.id} cert={cert} onZoom={setZoomed} />
                  ))}
                </div>
              </div>
            ) : (
              <DogChapterSection chapter={chapter} onZoom={setZoomed} />
            )}
            </div>
          </div>
        ))}

        {/* Branding banner: Gesundheit von Anfang an */}
        <div
          className="border-t border-[#1f1f1f] pt-16 mb-16 animate-on-scroll"
          data-testid="banner-gesundheit"
        >
          <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 border border-gold/30 shadow-2xl shadow-gold/5">
            <img
              src={brandingGesundheitPath}
              alt="Gesundheit von Anfang an – kangal-yildirim.de · VDH · FCI"
              className="w-full h-auto max-h-[500px] object-contain"
              loading="lazy"
            />
          </div>
          <p className="mt-6 text-center text-gold text-[10px] tracking-[0.35em] uppercase font-semibold">
            Unser Versprechen
          </p>
          <p className="mt-2 text-center text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Gesundheit, Wesen und Standard – von der ersten Welpenwoche an. Unter dem Dach von VDH
            und FCI.
          </p>
        </div>

        {/* Mitgliedschaften flip cards */}
        <div className="border-t border-[#1f1f1f] pt-16">
          <h2 className="text-center font-display text-sm mb-12 text-gray-500 tracking-[0.3em] uppercase">
            Mitgliedschaften & Anerkennungen
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                label: "FCI",
                title: "Fédération Cynologique Internationale",
                desc: "Internationaler Dachverband für die Anerkennung von Hunderassen weltweit.",
              },
              {
                label: "VDH",
                title: "Verband für das Deutsche Hundewesen",
                desc: "Eingetragener Züchter im VDH für Anatolischer Hirtenhund.",
              },
              {
                label: "BW",
                title: "Landesverband Baden-Württemberg",
                desc: "Aktive Teilnahme an Veranstaltungen des Landesverbandes.",
              },
              {
                label: "AHH",
                title: "Anatolischer Hirtenhund Standard",
                desc: "Zucht streng nach dem offiziellen FCI-Rassestandard.",
              },
            ].map((cert, i) => (
              <div
                key={i}
                className="flip-card animate-on-scroll"
                data-testid={`flipcard-${cert.label.toLowerCase()}`}
                tabIndex={0}
              >
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <span className="font-display font-black text-3xl md:text-4xl text-gold mb-3">
                      {cert.label}
                    </span>
                    <span className="text-xs text-gray-400 tracking-wide leading-tight">
                      {cert.title}
                    </span>
                  </div>
                  <div className="flip-card-back">
                    <Award className="w-8 h-8 text-gold mb-3" />
                    <p className="text-sm text-gray-200 leading-relaxed">{cert.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 animate-in fade-in duration-300"
          onClick={() => setZoomed(null)}
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
          data-testid="cert-lightbox"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setZoomed(null);
            }}
            className="absolute top-5 right-5 md:top-8 md:right-8 text-white/70 hover:text-gold transition-colors p-2 border border-white/20 hover:border-gold/40 rounded-full"
            aria-label="Schliessen"
            data-testid="cert-lightbox-close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative max-w-6xl w-full max-h-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={zoomed.src}
              alt={zoomed.title}
              className="w-full h-auto max-h-[85vh] object-contain shadow-2xl shadow-gold/10"
            />
            <div className="mt-4 text-center">
              <p className="text-gold text-[10px] tracking-[0.3em] uppercase mb-1">{zoomed.badge}</p>
              <p className="text-white text-sm md:text-base font-display">{zoomed.title}</p>
            </div>
          </div>
        </div>
      )}

      <span className="sr-only" aria-hidden="true" data-testid="cert-count">
        {totalCertCount} Zertifikate
      </span>
    </section>
  );
}
