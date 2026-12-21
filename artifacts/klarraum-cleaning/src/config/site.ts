import {
  Building2,
  Brush,
  CalendarDays,
  DoorOpen,
  GlassWater,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  SprayCan,
  Stethoscope,
  Warehouse,
} from "lucide-react";

export const BUSINESS = {
  name: "Klarraum Gebäudereinigung",
  shortName: "Klarraum",
  city: "Berlin",
  areaLabel: "Berlin und Umgebung",
  address: "Musterstraße 24, 10115 Berlin",
  phoneDisplay: "+49 30 555 01 82",
  phoneLink: "+49305550182",
  whatsapp: "49305550182",
  email: "hallo@klarraum-berlin.de",
  hours: "Mo–Fr, 08:00–18:00 Uhr",
  serviceAreas: [
    "Mitte",
    "Charlottenburg",
    "Kreuzberg",
    "Friedrichshain",
    "Prenzlauer Berg",
    "Schöneberg",
    "Neukölln",
    "Wedding",
  ],
  company: "Klarraum Gebäudereinigung",
  googleReviewsUrl: "",
  contactNote:
    "Berlin als Einsatzgebiet sowie Kontakt- und Standortangaben sind editierbare Demo-Platzhalter und vor Veröffentlichung zu ersetzen.",
};

export const SERVICE_LIST = [
  {
    slug: "unterhaltsreinigung",
    title: "Unterhaltsreinigung",
    short: "Regelmäßige Pflege für Büros und Arbeitswelten.",
    detail:
      "Saubere Arbeitsplätze, gepflegte Gemeinschaftsflächen und verlässliche Abläufe – abgestimmt auf Ihren Betrieb und Ihre Nutzungszeiten.",
    icon: SprayCan,
    image: "/images/office-care.jpg",
    bullets: [
      "Individuelle Reinigungspläne",
      "Flexible Intervalle und Einsatzzeiten",
      "Dokumentierte Leistungsübersicht",
    ],
  },
  {
    slug: "buero-reinigung",
    title: "Büroreinigung",
    short: "Ein klarer Arbeitsplatz. Tag für Tag.",
    detail:
      "Vom einzelnen Büro bis zur zusammenhängenden Fläche: Wir stimmen Umfang und Rhythmus direkt mit Ihrem Team ab.",
    icon: Building2,
    image: "/images/hero-office.jpg",
    bullets: [
      "Arbeitsplätze und Besprechungsräume",
      "Küchen- und Sanitärbereiche",
      "Diskrete Durchführung",
    ],
  },
  {
    slug: "glasreinigung",
    title: "Glas- & Fensterreinigung",
    short: "Klare Sicht für Fenster und Glasflächen.",
    detail:
      "Glasflächen, Trennwände und Eingangsbereiche werden materialgerecht gereinigt – mit einem sicheren Blick für Details.",
    icon: GlassWater,
    image: "/images/window-cleaning.jpg",
    bullets: [
      "Innen- und Außenverglasung",
      "Glastrennwände und Eingänge",
      "Termin nach Ihrem Bedarf",
    ],
  },
  {
    slug: "grundreinigung",
    title: "Grundreinigung",
    short: "Gründlich bis in die Ecken und Kanten.",
    detail:
      "Wenn eine Fläche einen frischen Start braucht, planen wir eine intensive Reinigung passend zu Material, Zustand und Nutzung.",
    icon: Brush,
    image: "/images/floor-care.jpg",
    bullets: [
      "Bedarfsgerechter Leistungsumfang",
      "Geeignete Verfahren je Oberfläche",
      "Vor-Ort-Besichtigung möglich",
    ],
  },
  {
    slug: "hausmeisterservice",
    title: "Hausmeisterservice",
    short: "Ein verlässlicher Blick auf Ihr Gebäude.",
    detail:
      "Regelmäßige Kontrollgänge und abgestimmte Unterstützungsleistungen helfen, Gemeinschafts- und Gewerbeflächen ordentlich zu halten.",
    icon: Warehouse,
    image: "/images/stairwell.jpg",
    bullets: [
      "Regelmäßige Objektkontrollen",
      "Ordnung in Gemeinschaftsflächen",
      "Direkte Meldung besonderer Vorkommnisse",
    ],
  },
  {
    slug: "bauendreinigung",
    title: "Bau- & Endreinigung",
    short: "Bezugsfertige Flächen nach Umbau und Ausbau.",
    detail:
      "Nach Bauarbeiten beseitigen wir Staub, Rückstände und Schutzfolien und machen Räume bereit für die nächste Nutzung.",
    icon: Warehouse,
    image: "/images/stairwell.jpg",
    bullets: [
      "Baugrob- und Baufeinreinigung",
      "Flächen und Oberflächen im Blick",
      "Abstimmung mit Bauzeiten",
    ],
  },
  {
    slug: "praxisreinigung",
    title: "Praxisreinigung",
    short: "Sorgfalt für sensible Räume und Abläufe.",
    detail:
      "Reinigung von Praxis- und Behandlungsbereichen nach gemeinsam definierten Anforderungen und klar abgestimmten Routinen.",
    icon: Stethoscope,
    image: "/images/medical-practice.jpg",
    bullets: [
      "Abläufe passend zum Praxisbetrieb",
      "Sorgfältige Bereichsplanung",
      "Vertraulicher Umgang vor Ort",
    ],
  },
  {
    slug: "treppenhausreinigung",
    title: "Treppenhausreinigung",
    short: "Gepflegte Eingänge, Etagen und Treppen.",
    detail:
      "Ein sauberer erster Eindruck für Gebäude und Gemeinschaftsflächen – regelmäßig oder nach individuellem Anlass.",
    icon: DoorOpen,
    image: "/images/stairwell.jpg",
    bullets: [
      "Treppen, Handläufe und Eingänge",
      "Abgestimmter Reinigungsrhythmus",
      "Für Gewerbe und Verwaltung",
    ],
  },
];

export const TRUST = [
  {
    icon: ShieldCheck,
    title: "Persönliche Abstimmung",
    text: "Abläufe passend zu Ihrem Objekt",
  },
  {
    icon: CalendarDays,
    title: "Planbare Einsätze",
    text: "Zeiten nach Ihrem Betriebsalltag",
  },
  {
    icon: Leaf,
    title: "Bewusst reinigen",
    text: "Material und Mittel im Blick",
  },
  {
    icon: HeartHandshake,
    title: "Fester Kontakt",
    text: "Direkte Kommunikation statt Umwege",
  },
];

export const PORTFOLIO = [
  {
    title: "Arbeitswelt mit Weitblick",
    category: "Büro",
    image: "/images/hero-office.jpg",
    label: "Büroreinigung",
  },
  {
    title: "Gepflegte Gewerbefläche",
    category: "Gewerbe",
    image: "/images/office-care.jpg",
    label: "Gewerbeobjekt",
  },
  {
    title: "Praxisräume, klar vorbereitet",
    category: "Praxis",
    image: "/images/medical-practice.jpg",
    label: "Praxisreinigung",
  },
  {
    title: "Ein ruhiger Weg nach oben",
    category: "Treppenhaus",
    image: "/images/stairwell.jpg",
    label: "Treppenhausreinigung",
  },
  {
    title: "Klare Flächen bis zum Fenster",
    category: "Glas",
    image: "/images/window-cleaning.jpg",
    label: "Glasreinigung",
  },
];

export const FAQ = [
  [
    "Was kostet eine professionelle Gebäudereinigung?",
    "Der Preis richtet sich nach Fläche, Nutzung, Häufigkeit und Leistungsumfang. Der Rechner bietet einen unverbindlichen Richtwert; ein Angebot erstellen wir nach einer individuellen Abstimmung.",
  ],
  [
    "Wie oft sollte ein Büro gereinigt werden?",
    "Das hängt von Größe, Nutzung und Besucheraufkommen ab. Gemeinsam legen wir ein Intervall fest, das zum tatsächlichen Bedarf passt.",
  ],
  [
    "Bieten Sie kostenlose Besichtigungen an?",
    "Eine Besichtigung kann nach Absprache helfen, Anforderungen und Besonderheiten des Objekts besser einzuschätzen.",
  ],
  [
    "Kann ich einen individuellen Reinigungsplan erhalten?",
    "Ja. Umfang und Rhythmus werden auf die Flächen, Nutzungszeiten und Prioritäten abgestimmt.",
  ],
  [
    "Sind kurzfristige Termine möglich?",
    "Verfügbare Termine klären wir direkt mit Ihnen. Teilen Sie uns Ihren gewünschten Zeitraum im Anfrageformular mit.",
  ],
  [
    "Welche Reinigungsmittel verwenden Sie?",
    "Mittel und Verfahren sollten zum jeweiligen Material und Einsatz passen. Die konkrete Auswahl wird vor Ort abgestimmt.",
  ],
  [
    "Arbeiten Sie auch am Wochenende?",
    "Mögliche Einsätze am Wochenende stimmen wir individuell und abhängig von der Verfügbarkeit ab.",
  ],
  [
    "Wie kann ich ein Angebot anfordern?",
    "Nutzen Sie das Anfrageformular oder rufen Sie uns an. Nach den ersten Eckdaten besprechen wir die nächsten Schritte.",
  ],
];

export const ADDITIONAL_SERVICES = [
  "Fensterreinigung",
  "Grundreinigung",
  "Sanitärreinigung",
  "Küchenreinigung",
];

export const BEFORE_AFTER_EXAMPLES = [
  {
    title: "Bodenreinigung",
    before: "/images/klarraum-floor-before.jpg",
    after: "/images/klarraum-floor-after.jpg",
  },
  {
    title: "Sanitärreinigung",
    before: "/images/klarraum-bathroom-before.jpg",
    after: "/images/klarraum-bathroom-after.jpg",
  },
  {
    title: "Büroreinigung",
    before: "/images/klarraum-office-before.jpg",
    after: "/images/klarraum-office-after.jpg",
  },
  {
    title: "Grundreinigung",
    before: "/images/klarraum-deep-clean-before.jpg",
    after: "/images/klarraum-deep-clean-after.jpg",
  },
];

export const VALUE_COMPARISON = [
  [
    "Unzuverlässige Reinigungstermine",
    "Planbare Einsätze nach abgestimmtem Rhythmus",
  ],
  ["Schwankende Reinigungsqualität", "Regelmäßige Kontrollen nach Vereinbarung"],
  ["Schlechte Kommunikation", "Feste Ansprechperson für Ihr Objekt"],
  ["Unklare Leistungsumfänge", "Transparente, individuell abgestimmte Angebote"],
];
