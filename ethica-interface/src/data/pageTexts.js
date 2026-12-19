/**
 * Page texts in each language of the selector.
 */

/** Textus: `term` is shown as a sample glossary word. */
export const TEXTUS_INTRO = {
  en: {
    before: "The Ethica as Spinoza built it: each part opens with definitions, axioms and postulates, from which every proposition is demonstrated. Click a heading to unfold it, a ",
    term: "dotted word",
    after: " for its translation.",
  },
  de: {
    before: "Die Ethik, wie Spinoza sie aufgebaut hat: Jeder Teil beginnt mit Definitionen, Axiomen und Postulaten, aus denen jeder Lehrsatz bewiesen wird. Klicken Sie auf eine Überschrift, um sie aufzuklappen, und auf ein ",
    term: "punktiert unterstrichenes Wort",
    after: ", um seine Übersetzung zu sehen.",
  },
  nl: {
    before: "De Ethica zoals Spinoza haar heeft opgebouwd: elk deel begint met definities, axioma's en postulaten, waaruit elke stelling wordt bewezen. Klik op een kop om die open te klappen, en op een ",
    term: "gestippeld onderstreept woord",
    after: " voor de vertaling.",
  },
  no: {
    before: "Etikken slik Spinoza bygde den opp: hver del begynner med definisjoner, aksiomer og postulater, som hver læresetning bevises ut fra. Klikk på en overskrift for å folde den ut, og på et ",
    term: "prikkete understreket ord",
    after: " for å se oversettelsen.",
  },
  fr: {
    before: "L'Éthique telle que Spinoza l'a construite : chaque partie s'ouvre sur des définitions, des axiomes et des postulats, à partir desquels chaque proposition est démontrée. Cliquez sur un titre pour le déplier, et sur un ",
    term: "mot souligné en pointillés",
    after: " pour sa traduction.",
  },
  it: {
    before: "L'Etica così come Spinoza l'ha costruita: ogni parte si apre con definizioni, assiomi e postulati, dai quali è dimostrata ogni proposizione. Clicca su un titolo per aprirlo, e su una ",
    term: "parola sottolineata a puntini",
    after: " per vederne la traduzione.",
  },
  es: {
    before: "La Ética tal como Spinoza la construyó: cada parte se abre con definiciones, axiomas y postulados, a partir de los cuales se demuestra cada proposición. Haz clic en un título para desplegarlo, y en una ",
    term: "palabra subrayada con puntos",
    after: " para ver su traducción.",
  },
  pl: {
    before: "Etyka w kształcie nadanym jej przez Spinozę: każda część zaczyna się od definicji, aksjomatów i postulatów, z których dowodzi się każdego twierdzenia. Kliknij nagłówek, aby go rozwinąć, a ",
    term: "słowo podkreślone kropkami",
    after: ", aby zobaczyć jego tłumaczenie.",
  },
};

/** Polish counts: 2–4 (but not 12–14) take the nominative plural, the rest the genitive. */
const polishWords = (n) =>
  n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14)
    ? `${n} trudne słowa i wyrażenia`
    : `${n} trudnych słów i wyrażeń`;

/** Glossarium: functions of the number of entries. */
export const GLOSSARIUM_INTRO = {
  en: (n) => `${n} difficult words and expressions of the Ethica, with their usual renderings in eight languages. Words in brackets give a second rendering found in translations.`,
  de: (n) => `${n} schwierige Wörter und Wendungen der Ethik mit ihren üblichen Wiedergaben in acht Sprachen. Wörter in Klammern nennen eine zweite Wiedergabe, die in Übersetzungen vorkommt.`,
  nl: (n) => `${n} moeilijke woorden en uitdrukkingen uit de Ethica, met hun gebruikelijke weergave in acht talen. Woorden tussen haakjes geven een tweede weergave die in vertalingen voorkomt.`,
  no: (n) => `${n} vanskelige ord og uttrykk fra Etikken, med de vanlige gjengivelsene på åtte språk. Ord i parentes gir en annen gjengivelse som finnes i oversettelser.`,
  fr: (n) => `${n} mots et expressions difficiles de l'Éthique, avec leurs équivalents usuels en huit langues. Les mots entre parenthèses donnent un second équivalent, attesté dans les traductions.`,
  it: (n) => `${n} parole ed espressioni difficili dell'Etica, con le loro rese abituali in otto lingue. Le parole tra parentesi danno una seconda resa che si trova nelle traduzioni.`,
  es: (n) => `${n} palabras y expresiones difíciles de la Ética, con sus equivalentes habituales en ocho idiomas. Las palabras entre paréntesis dan un segundo equivalente que aparece en las traducciones.`,
  pl: (n) => `${polishWords(n)} z Etyki wraz z ich zwykłymi odpowiednikami w ośmiu językach. Słowa w nawiasach podają drugi odpowiednik spotykany w przekładach.`,
};

/** Glossarium: placeholder of the search box. */
export const GLOSSARIUM_SEARCH = {
  en: "Search in Latin or any language…",
  de: "In Latein oder einer beliebigen Sprache suchen…",
  nl: "Zoeken in het Latijn of in een andere taal…",
  no: "Søk på latin eller et hvilket som helst språk…",
  fr: "Rechercher en latin ou dans n'importe quelle langue…",
  it: "Cerca in latino o in qualsiasi lingua…",
  es: "Buscar en latín o en cualquier idioma…",
  pl: "Szukaj po łacinie lub w dowolnym języku…",
};
