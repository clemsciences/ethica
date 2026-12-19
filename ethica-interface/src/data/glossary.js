/**
 * Glossarium: difficult Latin words of the Ethica with their usual renderings.
 *
 * `match` lists the forms found in the text (written with "ae"/"oe" for æ/œ,
 * lowercase). A trailing "*" matches any ending; several words make a phrase.
 * Entries with `grammatica: true` are function words, highlighted only on demand.
 */

export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
  { code: "nl", name: "Nederlands" },
  { code: "no", name: "Norsk" },
  { code: "fr", name: "Français" },
  { code: "it", name: "Italiano" },
  { code: "es", name: "Español" },
  { code: "pl", name: "Polski" },
];

export const CATEGORIES = {
  metaphysica: "Metaphysica",
  cognitio: "Cognitio",
  affectus: "Affectus",
  ethica: "Ethica",
  structura: "Ordo geometricus",
  grammatica: "Grammatica",
};

export const GLOSSARY = [
  // ── Metaphysica ────────────────────────────────────────────────
  {
    lemma: "substantia", grammar: "f., -æ", category: "metaphysica",
    match: ["substanti*"],
    t: { en: "substance", de: "Substanz", nl: "substantie", no: "substans", fr: "substance", it: "sostanza", es: "sustancia", pl: "substancja" },
  },
  {
    lemma: "attributum", grammar: "n., -i", category: "metaphysica",
    match: ["attribut*"],
    t: { en: "attribute", de: "Attribut", nl: "attribuut", no: "attributt", fr: "attribut", it: "attributo", es: "atributo", pl: "atrybut" },
  },
  {
    lemma: "modus", grammar: "m., -i", category: "metaphysica",
    match: ["modus", "modi", "modum", "modorum", "modis", "modos"],
    t: { en: "mode", de: "Modus", nl: "modus", no: "modus", fr: "mode", it: "modo", es: "modo", pl: "modus" },
  },
  {
    lemma: "causa sui", grammar: "f.", category: "metaphysica",
    match: ["causa sui", "causam sui", "causae sui"],
    t: { en: "cause of itself", de: "Ursache seiner selbst", nl: "oorzaak van zichzelf", no: "årsak til seg selv", fr: "cause de soi", it: "causa di sé", es: "causa de sí", pl: "przyczyna samej siebie" },
  },
  {
    lemma: "causa immanens", grammar: "f.", category: "metaphysica",
    match: ["caus* immanen*"],
    t: { en: "immanent cause", de: "immanente Ursache", nl: "immanente (inblijvende) oorzaak", no: "immanent årsak", fr: "cause immanente", it: "causa immanente", es: "causa inmanente", pl: "przyczyna immanentna" },
  },
  {
    lemma: "essentia", grammar: "f., -æ", category: "metaphysica",
    match: ["essenti*"],
    t: { en: "essence", de: "Wesen", nl: "wezen (essentie)", no: "vesen (essens)", fr: "essence", it: "essenza", es: "esencia", pl: "istota" },
  },
  {
    lemma: "existentia", grammar: "f., -æ", category: "metaphysica",
    match: ["existenti*"],
    t: { en: "existence", de: "Existenz (Dasein)", nl: "bestaan (existentie)", no: "eksistens", fr: "existence", it: "esistenza", es: "existencia", pl: "istnienie" },
  },
  {
    lemma: "absolute infinitum", grammar: "adj. n.", category: "metaphysica",
    match: ["absolute infinit*"],
    t: { en: "absolutely infinite", de: "absolut unendlich", nl: "absoluut oneindig", no: "absolutt uendelig", fr: "absolument infini", it: "assolutamente infinito", es: "absolutamente infinito", pl: "absolutnie nieskończony" },
  },
  {
    lemma: "Deus sive Natura", grammar: "", category: "metaphysica",
    match: ["deus sive natura", "deus seu natura", "deum sive naturam", "deum seu naturam", "dei sive naturae", "dei seu naturae"],
    t: { en: "God, or Nature", de: "Gott oder die Natur", nl: "God oftewel de Natuur", no: "Gud eller Naturen", fr: "Dieu, c'est-à-dire la Nature", it: "Dio ossia la Natura", es: "Dios, o sea, la Naturaleza", pl: "Bóg, czyli Natura" },
  },
  {
    lemma: "natura naturans / naturata", grammar: "f.", category: "metaphysica",
    match: ["natur* naturan*", "natur* naturat*"],
    t: { en: "nature naturing / nature natured", de: "schaffende / geschaffene Natur", nl: "scheppende / geschapen natuur", no: "skapende / skapt natur", fr: "nature naturante / naturée", it: "natura naturante / naturata", es: "naturaleza naturante / naturada", pl: "natura tworząca / stworzona" },
  },
  {
    lemma: "res singularis", grammar: "f.", category: "metaphysica",
    match: ["res singular*", "rei singular*", "rem singular*", "rerum singular*", "rebus singular*"],
    t: { en: "singular thing", de: "Einzelding", nl: "enkelvoudig ding", no: "enkeltting", fr: "chose singulière", it: "cosa singolare", es: "cosa singular", pl: "rzecz jednostkowa" },
  },
  {
    lemma: "extensio", grammar: "f., -onis", category: "metaphysica",
    match: ["extensio*"],
    t: { en: "extension", de: "Ausdehnung", nl: "uitgebreidheid", no: "utstrekning", fr: "étendue", it: "estensione", es: "extensión", pl: "rozciągłość" },
  },
  {
    lemma: "cogitatio", grammar: "f., -onis", category: "metaphysica",
    match: ["cogitatio*"],
    t: { en: "thought", de: "Denken", nl: "denken", no: "tenkning", fr: "pensée", it: "pensiero", es: "pensamiento", pl: "myślenie" },
  },
  {
    lemma: "res cogitans / res extensa", grammar: "f.", category: "metaphysica",
    match: ["res cogitans", "rem cogitantem", "rei cogitantis", "res extensa", "rem extensam", "rei extensae"],
    t: { en: "thinking thing / extended thing", de: "denkendes / ausgedehntes Ding", nl: "denkend / uitgebreid ding", no: "tenkende / utstrakt ting", fr: "chose pensante / étendue", it: "cosa pensante / estesa", es: "cosa pensante / extensa", pl: "rzecz myśląca / rozciągła" },
  },
  {
    lemma: "affectio", grammar: "f., -onis", category: "metaphysica",
    match: ["affectio*"],
    t: { en: "affection", de: "Affektion", nl: "affectie (aandoening)", no: "affeksjon (tilstand)", fr: "affection", it: "affezione", es: "afección", pl: "afekcja (stan)" },
  },
  {
    lemma: "afficio (affici)", grammar: "v., -ere, -feci, -fectum", category: "metaphysica",
    match: ["affic*"],
    t: { en: "to affect (to be affected)", de: "affizieren (affiziert werden)", nl: "aandoen (aangedaan worden)", no: "påvirke (bli påvirket)", fr: "affecter (être affecté)", it: "affettare (essere affetto)", es: "afectar (ser afectado)", pl: "pobudzać (doznawać)" },
  },
  {
    lemma: "necessitas", grammar: "f., -atis", category: "metaphysica",
    match: ["necessitas", "necessitat*"],
    t: { en: "necessity", de: "Notwendigkeit", nl: "noodzakelijkheid", no: "nødvendighet", fr: "nécessité", it: "necessità", es: "necesidad", pl: "konieczność" },
  },
  {
    lemma: "contingens", grammar: "adj., -entis", category: "metaphysica",
    match: ["contingen*"],
    t: { en: "contingent", de: "zufällig (kontingent)", nl: "toevallig (contingent)", no: "tilfeldig (kontingent)", fr: "contingent", it: "contingente", es: "contingente", pl: "przypadkowy" },
  },
  {
    lemma: "æternitas", grammar: "f., -atis", category: "metaphysica",
    match: ["aeternitas", "aeternitat*"],
    t: { en: "eternity", de: "Ewigkeit", nl: "eeuwigheid", no: "evighet", fr: "éternité", it: "eternità", es: "eternidad", pl: "wieczność" },
  },
  {
    lemma: "sub specie æternitatis", grammar: "", category: "metaphysica",
    match: ["sub specie aeternitatis", "sub aeternitatis specie", "sub specie aeterni*", "sub aeternitatis speciem"],
    t: { en: "under the aspect of eternity", de: "unter dem Gesichtspunkt der Ewigkeit", nl: "onder het aspect van de eeuwigheid", no: "under evighetens synsvinkel", fr: "sous l'aspect de l'éternité", it: "sotto la specie dell'eternità", es: "bajo la especie de la eternidad", pl: "pod postacią wieczności" },
  },
  {
    lemma: "duratio", grammar: "f., -onis", category: "metaphysica",
    match: ["duratio*"],
    t: { en: "duration", de: "Dauer", nl: "duur", no: "varighet", fr: "durée", it: "durata", es: "duración", pl: "trwanie" },
  },
  {
    lemma: "perfectio", grammar: "f., -onis", category: "metaphysica",
    match: ["perfectio", "perfection*"],
    t: { en: "perfection", de: "Vollkommenheit", nl: "volmaaktheid", no: "fullkommenhet", fr: "perfection", it: "perfezione", es: "perfección", pl: "doskonałość" },
  },
  {
    lemma: "realitas", grammar: "f., -atis", category: "metaphysica",
    match: ["realitas", "realitat*"],
    t: { en: "reality", de: "Realität", nl: "realiteit (werkelijkheid)", no: "realitet", fr: "réalité", it: "realtà", es: "realidad", pl: "realność" },
  },
  {
    lemma: "potentia", grammar: "f., -æ", category: "metaphysica",
    match: ["potentia*"],
    t: { en: "power", de: "Macht (Vermögen)", nl: "macht (vermogen)", no: "makt (evne)", fr: "puissance", it: "potenza", es: "potencia", pl: "moc (potęga)" },
  },
  {
    lemma: "potestas", grammar: "f., -atis", category: "metaphysica",
    match: ["potestas", "potestat*"],
    t: { en: "power, authority", de: "Gewalt", nl: "macht (gezag)", no: "makt (herredømme)", fr: "pouvoir", it: "potere", es: "potestad (poder)", pl: "władza" },
  },
  {
    lemma: "in suo esse perseverare", grammar: "", category: "metaphysica",
    match: ["in suo esse persever*", "in esse suo persever*"],
    t: { en: "to persevere in its being", de: "in seinem Sein verharren", nl: "in zijn bestaan volharden", no: "å forbli i sin væren", fr: "persévérer dans son être", it: "perseverare nel proprio essere", es: "perseverar en su ser", pl: "trwać w swoim istnieniu" },
  },
  {
    lemma: "conatus", grammar: "m., -us", category: "metaphysica",
    match: ["conatus", "conatum", "conatu", "conatui", "conatibus"],
    t: { en: "striving (endeavour)", de: "Streben", nl: "streven", no: "strev", fr: "effort", it: "sforzo", es: "esfuerzo", pl: "dążenie" },
  },
  {
    lemma: "ens rationis", grammar: "n.", category: "metaphysica",
    match: ["ens rationis", "entia rationis", "entis rationis"],
    t: { en: "being of reason", de: "Gedankending", nl: "gedachtending", no: "tankeskapning", fr: "être de raison", it: "ente di ragione", es: "ente de razón", pl: "byt myślny" },
  },

  // ── Cognitio ───────────────────────────────────────────────────
  {
    lemma: "mens", grammar: "f., mentis", category: "cognitio",
    match: ["mens", "mentis", "menti", "mentem", "mente"],
    t: { en: "mind", de: "Geist", nl: "geest", no: "ånd (sjel)", fr: "esprit (âme)", it: "mente", es: "mente (alma)", pl: "umysł" },
  },
  {
    lemma: "animus", grammar: "m., -i", category: "cognitio",
    match: ["animus", "animi", "animo", "animum"],
    t: { en: "mind, spirit", de: "Gemüt", nl: "gemoed", no: "sinn (gemytt)", fr: "âme", it: "animo", es: "ánimo", pl: "dusza (duch)" },
  },
  {
    lemma: "intellectus", grammar: "m., -us", category: "cognitio",
    match: ["intellectus", "intellectum", "intellectu", "intellectui"],
    t: { en: "intellect (understanding)", de: "Verstand", nl: "verstand", no: "forstand (intellekt)", fr: "entendement", it: "intelletto", es: "entendimiento", pl: "intelekt" },
  },
  {
    lemma: "ratio", grammar: "f., -onis", category: "cognitio",
    match: ["ratio", "rationis", "rationi", "rationem", "ratione"],
    t: { en: "reason", de: "Vernunft", nl: "rede", no: "fornuft", fr: "raison", it: "ragione", es: "razón", pl: "rozum" },
  },
  {
    lemma: "imaginatio", grammar: "f., -onis", category: "cognitio",
    match: ["imaginatio*"],
    t: { en: "imagination", de: "Einbildung (Imagination)", nl: "verbeelding", no: "forestilling (innbilning)", fr: "imagination", it: "immaginazione", es: "imaginación", pl: "wyobraźnia" },
  },
  {
    lemma: "scientia intuitiva", grammar: "f.", category: "cognitio",
    match: ["scienti* intuitiv*"],
    t: { en: "intuitive knowledge", de: "intuitives Wissen", nl: "intuïtieve kennis", no: "intuitiv kunnskap", fr: "science intuitive", it: "scienza intuitiva", es: "ciencia intuitiva", pl: "wiedza intuicyjna" },
  },
  {
    lemma: "notiones communes", grammar: "f. pl.", category: "cognitio",
    match: ["notion* commun*"],
    t: { en: "common notions", de: "Gemeinbegriffe", nl: "algemene begrippen", no: "felles begreper", fr: "notions communes", it: "nozioni comuni", es: "nociones comunes", pl: "pojęcia wspólne" },
  },
  {
    lemma: "adæquatus / inadæquatus", grammar: "adj.", category: "cognitio",
    match: ["adaequat*", "inadaequat*"],
    t: { en: "adequate / inadequate", de: "adäquat / inadäquat", nl: "adequaat / inadequaat", no: "adekvat / inadekvat", fr: "adéquat / inadéquat", it: "adeguato / inadeguato", es: "adecuado / inadecuado", pl: "adekwatny / nieadekwatny" },
  },
  {
    lemma: "ideatum", grammar: "n., -i", category: "cognitio",
    match: ["ideat*"],
    t: { en: "object of an idea (ideatum)", de: "Gegenstand der Idee (Ideat)", nl: "ideaat (voorwerp van de idee)", no: "ideens gjenstand", fr: "idéat", it: "ideato", es: "ideado", pl: "przedmiot idei" },
  },
  {
    lemma: "concipio", grammar: "v., -ere, -cepi, -ceptum", category: "cognitio",
    match: ["concip*"],
    t: { en: "to conceive", de: "begreifen", nl: "begrijpen (opvatten)", no: "oppfatte (begripe)", fr: "concevoir", it: "concepire", es: "concebir", pl: "pojmować" },
  },
  {
    lemma: "involvo", grammar: "v., -ere, -volvi, -volutum", category: "cognitio",
    match: ["involv*"],
    t: { en: "to involve (imply)", de: "einschließen", nl: "insluiten", no: "innebære", fr: "envelopper (impliquer)", it: "implicare", es: "implicar (envolver)", pl: "zawierać" },
  },
  {
    lemma: "ordo et connexio", grammar: "m. + f.", category: "cognitio",
    match: ["connexio*"],
    t: { en: "order and connection", de: "Ordnung und Verknüpfung", nl: "orde en samenhang", no: "orden og sammenheng", fr: "ordre et connexion", it: "ordine e connessione", es: "orden y conexión", pl: "porządek i powiązanie" },
  },
  {
    lemma: "voluntas", grammar: "f., -atis", category: "cognitio",
    match: ["voluntas", "voluntat*"],
    t: { en: "will", de: "Wille", nl: "wil", no: "vilje", fr: "volonté", it: "volontà", es: "voluntad", pl: "wola" },
  },
  {
    lemma: "volitio", grammar: "f., -onis", category: "cognitio",
    match: ["volitio*"],
    t: { en: "volition", de: "Wollung (Willensakt)", nl: "wilsakt", no: "viljesakt", fr: "volition", it: "volizione", es: "volición", pl: "akt woli" },
  },

  // ── Affectus ───────────────────────────────────────────────────
  {
    lemma: "affectus", grammar: "m., -us", category: "affectus",
    match: ["affectus", "affectum", "affectuum", "affectibus", "affectu"],
    t: { en: "affect (emotion)", de: "Affekt", nl: "affect (gemoedsaandoening)", no: "affekt", fr: "affect (sentiment)", it: "affetto", es: "afecto", pl: "afekt (uczucie)" },
  },
  {
    lemma: "passio", grammar: "f., -onis", category: "affectus",
    match: ["passio*"],
    t: { en: "passion", de: "Leiden (Leidenschaft)", nl: "lijding (passie)", no: "lidelse (lidenskap)", fr: "passion", it: "passione", es: "pasión", pl: "doznanie (namiętność)" },
  },
  {
    lemma: "pathema animi", grammar: "n.", category: "affectus",
    match: ["pathema*"],
    t: { en: "passion of the mind", de: "Leiden des Gemüts", nl: "lijden van het gemoed", no: "sinnets lidelse", fr: "passion de l'âme", it: "passione dell'animo", es: "pasión del ánimo", pl: "doznanie duszy" },
  },
  {
    lemma: "actio", grammar: "f., -onis", category: "affectus",
    match: ["actio*"],
    t: { en: "action", de: "Handlung (Tun)", nl: "handeling", no: "handling", fr: "action", it: "azione", es: "acción", pl: "działanie" },
  },
  {
    lemma: "cupiditas", grammar: "f., -atis", category: "affectus",
    match: ["cupiditas", "cupiditat*"],
    t: { en: "desire", de: "Begierde", nl: "begeerte", no: "begjær", fr: "désir", it: "cupidità (desiderio)", es: "deseo", pl: "pożądanie" },
  },
  {
    lemma: "appetitus", grammar: "m., -us", category: "affectus",
    match: ["appetitus", "appetitum", "appetitu", "appetitui", "appetitibus"],
    t: { en: "appetite", de: "Trieb (Begehren)", nl: "drift", no: "drift (appetitt)", fr: "appétit", it: "appetito", es: "apetito", pl: "popęd" },
  },
  {
    lemma: "lætitia", grammar: "f., -æ", category: "affectus",
    match: ["laetiti*"],
    t: { en: "joy", de: "Freude (Lust)", nl: "blijdschap", no: "glede", fr: "joie", it: "letizia", es: "alegría", pl: "radość" },
  },
  {
    lemma: "tristitia", grammar: "f., -æ", category: "affectus",
    match: ["tristiti*"],
    t: { en: "sadness", de: "Trauer (Unlust)", nl: "droefheid", no: "sorg (tristhet)", fr: "tristesse", it: "tristezza", es: "tristeza", pl: "smutek" },
  },
  {
    lemma: "titillatio", grammar: "f., -onis", category: "affectus",
    match: ["titillatio*"],
    t: { en: "pleasure (localised)", de: "Kitzel", nl: "prikkeling", no: "pirring", fr: "chatouillement", it: "titillazione", es: "titilación (placer)", pl: "łechtanie (przyjemność)" },
  },
  {
    lemma: "hilaritas", grammar: "f., -atis", category: "affectus",
    match: ["hilaritas", "hilaritat*"],
    t: { en: "cheerfulness", de: "Heiterkeit", nl: "opgewektheid", no: "munterhet", fr: "gaieté", it: "ilarità", es: "hilaridad (regocijo)", pl: "pogodność" },
  },
  {
    lemma: "fluctuatio animi", grammar: "f.", category: "affectus",
    match: ["fluctuatio* animi", "animi fluctuatio*"],
    t: { en: "vacillation of mind", de: "Seelenschwankung", nl: "gemoedsschommeling", no: "sinnets vakling", fr: "flottement de l'âme", it: "fluttuazione dell'animo", es: "fluctuación del ánimo", pl: "chwiejność ducha" },
  },
  {
    lemma: "admiratio", grammar: "f., -onis", category: "affectus",
    match: ["admiratio*"],
    t: { en: "wonder", de: "Verwunderung", nl: "verwondering", no: "undring", fr: "étonnement (admiration)", it: "meraviglia (ammirazione)", es: "admiración (asombro)", pl: "podziw (zdziwienie)" },
  },
  {
    lemma: "contemptus", grammar: "m., -us", category: "affectus",
    match: ["contemptus", "contemptum", "contemptu"],
    t: { en: "contempt", de: "Verachtung", nl: "minachting", no: "forakt", fr: "mépris", it: "disprezzo", es: "desprecio", pl: "pogarda" },
  },
  {
    lemma: "commiseratio", grammar: "f., -onis", category: "affectus",
    match: ["commiseratio*"],
    t: { en: "pity (commiseration)", de: "Mitleid", nl: "medelijden", no: "medlidenhet", fr: "commisération (pitié)", it: "commiserazione", es: "conmiseración", pl: "współczucie (litość)" },
  },
  {
    lemma: "invidia", grammar: "f., -æ", category: "affectus",
    match: ["invidi*"],
    t: { en: "envy", de: "Neid", nl: "afgunst", no: "misunnelse", fr: "envie", it: "invidia", es: "envidia", pl: "zawiść" },
  },
  {
    lemma: "superbia", grammar: "f., -æ", category: "affectus",
    match: ["superbi*"],
    t: { en: "pride", de: "Hochmut", nl: "hoogmoed", no: "hovmod", fr: "orgueil", it: "superbia", es: "soberbia", pl: "pycha" },
  },
  {
    lemma: "humilitas", grammar: "f., -atis", category: "affectus",
    match: ["humilitas", "humilitat*"],
    t: { en: "humility", de: "Demut", nl: "nederigheid", no: "ydmykhet", fr: "humilité", it: "umiltà", es: "humildad", pl: "pokora" },
  },
  {
    lemma: "abjectio", grammar: "f., -onis", category: "affectus",
    match: ["abjectio*"],
    t: { en: "despondency (self-abasement)", de: "Niedergeschlagenheit", nl: "neerslachtigheid (zelfvernedering)", no: "nedslåtthet (selvfornedrelse)", fr: "abjection (mésestime de soi)", it: "abiezione", es: "abyección (abatimiento)", pl: "przygnębienie (poniżenie siebie)" },
  },
  {
    lemma: "pusillanimitas", grammar: "f., -atis", category: "affectus",
    match: ["pusillanimit*"],
    t: { en: "faintheartedness", de: "Kleinmut", nl: "kleinmoedigheid", no: "forsagthet", fr: "pusillanimité", it: "pusillanimità", es: "pusilanimidad", pl: "małoduszność" },
  },
  {
    lemma: "acquiescentia in se ipso", grammar: "f.", category: "affectus",
    match: ["acquiescenti*"],
    t: { en: "self-esteem (self-contentment)", de: "Selbstzufriedenheit", nl: "tevredenheid met zichzelf", no: "tilfredshet med seg selv", fr: "contentement de soi", it: "soddisfazione di sé", es: "contento de sí mismo", pl: "zadowolenie z siebie" },
  },
  {
    lemma: "ingenium", grammar: "n., -i", category: "affectus",
    match: ["ingeni*"],
    t: { en: "temperament (character)", de: "Sinnesart", nl: "gemoedsaard", no: "sinnelag (lynne)", fr: "complexion (naturel)", it: "indole (ingegno)", es: "índole (ingenio)", pl: "usposobienie" },
  },

  // ── Ethica ─────────────────────────────────────────────────────
  {
    lemma: "servitus", grammar: "f., -utis", category: "ethica",
    match: ["servitus", "servitut*"],
    t: { en: "bondage", de: "Knechtschaft", nl: "knechtschap (slavernij)", no: "trelldom", fr: "servitude", it: "schiavitù", es: "servidumbre", pl: "niewola" },
  },
  {
    lemma: "libertas", grammar: "f., -atis", category: "ethica",
    match: ["libertas", "libertat*"],
    t: { en: "freedom", de: "Freiheit", nl: "vrijheid", no: "frihet", fr: "liberté", it: "libertà", es: "libertad", pl: "wolność" },
  },
  {
    lemma: "virtus", grammar: "f., -utis", category: "ethica",
    match: ["virtus", "virtut*"],
    t: { en: "virtue", de: "Tugend", nl: "deugd", no: "dyd", fr: "vertu", it: "virtù", es: "virtud", pl: "cnota" },
  },
  {
    lemma: "fortitudo", grammar: "f., -inis", category: "ethica",
    match: ["fortitud*"],
    t: { en: "strength of character", de: "Seelenstärke", nl: "zielskracht", no: "sjelsstyrke", fr: "force d'âme", it: "fortezza", es: "fortaleza", pl: "hart ducha" },
  },
  {
    lemma: "animositas", grammar: "f., -atis", category: "ethica",
    match: ["animosit*"],
    t: { en: "tenacity (courage)", de: "Beherztheit", nl: "moed (kloekmoedigheid)", no: "mot", fr: "fermeté", it: "fermezza", es: "firmeza", pl: "męstwo" },
  },
  {
    lemma: "generositas", grammar: "f., -atis", category: "ethica",
    match: ["generosit*"],
    t: { en: "nobility (generosity)", de: "Edelmut", nl: "edelmoedigheid", no: "edelmodighet", fr: "générosité", it: "generosità", es: "generosidad", pl: "wspaniałomyślność" },
  },
  {
    lemma: "beatitudo", grammar: "f., -inis", category: "ethica",
    match: ["beatitud*"],
    t: { en: "blessedness", de: "Glückseligkeit", nl: "gelukzaligheid", no: "salighet", fr: "béatitude", it: "beatitudine", es: "beatitud", pl: "szczęśliwość" },
  },
  {
    lemma: "amor Dei intellectualis", grammar: "m.", category: "ethica",
    match: ["amor* dei intellectual*", "amor* intellectual*", "intellectual* amor*"],
    t: { en: "intellectual love of God", de: "geistige Liebe zu Gott", nl: "intellectuele liefde tot God", no: "intellektuell kjærlighet til Gud", fr: "amour intellectuel de Dieu", it: "amore intellettuale di Dio", es: "amor intelectual de Dios", pl: "intelektualna miłość Boga" },
  },
  {
    lemma: "vulgus", grammar: "n., -i", category: "ethica",
    match: ["vulgus", "vulgi"],
    t: { en: "the common people", de: "die Menge", nl: "het gewone volk", no: "mengden", fr: "le vulgaire", it: "il volgo", es: "el vulgo", pl: "pospólstwo" },
  },

  // ── Ordo geometricus (the labels of the tree) ──────────────────
  {
    lemma: "definitio", grammar: "f., -onis", category: "structura", match: [],
    t: { en: "definition", de: "Definition", nl: "definitie", no: "definisjon", fr: "définition", it: "definizione", es: "definición", pl: "definicja" },
  },
  {
    lemma: "explicatio", grammar: "f., -onis", category: "structura", match: [],
    t: { en: "explanation", de: "Erläuterung", nl: "verklaring", no: "forklaring", fr: "explication", it: "spiegazione", es: "explicación", pl: "objaśnienie" },
  },
  {
    lemma: "axioma", grammar: "n., -atis", category: "structura", match: [],
    t: { en: "axiom", de: "Axiom", nl: "axioma", no: "aksiom", fr: "axiome", it: "assioma", es: "axioma", pl: "aksjomat" },
  },
  {
    lemma: "postulatum", grammar: "n., -i", category: "structura", match: [],
    t: { en: "postulate", de: "Postulat (Forderung)", nl: "postulaat", no: "postulat", fr: "postulat", it: "postulato", es: "postulado", pl: "postulat" },
  },
  {
    lemma: "propositio", grammar: "f., -onis", category: "structura", match: [],
    t: { en: "proposition", de: "Lehrsatz", nl: "stelling", no: "læresetning", fr: "proposition", it: "proposizione", es: "proposición", pl: "twierdzenie" },
  },
  {
    lemma: "demonstratio", grammar: "f., -onis", category: "structura", match: [],
    t: { en: "demonstration (proof)", de: "Beweis", nl: "bewijs", no: "bevis", fr: "démonstration", it: "dimostrazione", es: "demostración", pl: "dowód" },
  },
  {
    lemma: "aliter", grammar: "adv.", category: "structura", match: [],
    t: { en: "otherwise (alternative proof)", de: "anders", nl: "anders", no: "på en annen måte", fr: "autrement", it: "altrimenti", es: "de otro modo", pl: "inaczej" },
  },
  {
    lemma: "corollarium", grammar: "n., -i", category: "structura", match: [],
    t: { en: "corollary", de: "Folgesatz (Zusatz)", nl: "gevolgtrekking (corollarium)", no: "korollar", fr: "corollaire", it: "corollario", es: "corolario", pl: "wniosek" },
  },
  {
    lemma: "scholium", grammar: "n., -i", category: "structura", match: [],
    t: { en: "scholium (explanatory note)", de: "Anmerkung", nl: "aanmerking (scholium)", no: "skolion (merknad)", fr: "scolie", it: "scolio", es: "escolio", pl: "scholium (przypis)" },
  },
  {
    lemma: "lemma", grammar: "n., -atis", category: "structura", match: [],
    t: { en: "lemma", de: "Hilfssatz", nl: "hulpstelling (lemma)", no: "hjelpesetning (lemma)", fr: "lemme", it: "lemma", es: "lema", pl: "lemat" },
  },
  {
    lemma: "præfatio", grammar: "f., -onis", category: "structura", match: [],
    t: { en: "preface", de: "Vorrede", nl: "voorrede", no: "forord", fr: "préface", it: "prefazione", es: "prefacio", pl: "przedmowa" },
  },
  {
    lemma: "appendix", grammar: "f., -icis", category: "structura", match: [],
    t: { en: "appendix", de: "Anhang", nl: "aanhangsel", no: "tillegg", fr: "appendice", it: "appendice", es: "apéndice", pl: "dodatek" },
  },
  {
    lemma: "caput", grammar: "n., -itis", category: "structura", match: [],
    t: { en: "chapter", de: "Kapitel", nl: "hoofdstuk", no: "kapittel", fr: "chapitre", it: "capitolo", es: "capítulo", pl: "rozdział" },
  },

  // ── Grammatica (frequent function words) ───────────────────────
  {
    lemma: "quatenus", grammar: "conj.", category: "grammatica", grammatica: true,
    match: ["quatenus"],
    t: { en: "insofar as", de: "insofern", nl: "voor zover", no: "for så vidt som", fr: "en tant que", it: "in quanto", es: "en cuanto", pl: "o ile" },
  },
  {
    lemma: "eatenus", grammar: "adv.", category: "grammatica", grammatica: true,
    match: ["eatenus"],
    t: { en: "to that extent", de: "insoweit", nl: "in zoverre", no: "i den grad", fr: "dans cette mesure", it: "in tanto", es: "en esa medida", pl: "o tyle" },
  },
  {
    lemma: "sive / seu", grammar: "conj.", category: "grammatica", grammatica: true,
    match: ["sive", "seu"],
    t: { en: "or, that is", de: "oder, das heißt", nl: "oftewel", no: "eller, det vil si", fr: "ou, c'est-à-dire", it: "ossia", es: "o sea", pl: "czyli" },
  },
  {
    lemma: "nempe", grammar: "adv.", category: "grammatica", grammatica: true,
    match: ["nempe"],
    t: { en: "namely", de: "nämlich", nl: "namelijk", no: "nemlig", fr: "à savoir", it: "cioè", es: "a saber", pl: "mianowicie" },
  },
  {
    lemma: "quicquid", grammar: "pron.", category: "grammatica", grammatica: true,
    match: ["quicquid"],
    t: { en: "whatever", de: "was auch immer", nl: "wat ook", no: "hva enn", fr: "tout ce qui", it: "qualunque cosa", es: "cualquier cosa que", pl: "cokolwiek" },
  },
  {
    lemma: "tametsi", grammar: "conj.", category: "grammatica", grammatica: true,
    match: ["tametsi"],
    t: { en: "although", de: "obgleich", nl: "hoewel", no: "skjønt", fr: "bien que", it: "sebbene", es: "aunque", pl: "chociaż" },
  },
  {
    lemma: "proinde", grammar: "adv.", category: "grammatica", grammatica: true,
    match: ["proinde"],
    t: { en: "consequently", de: "folglich", nl: "bijgevolg", no: "følgelig", fr: "par conséquent", it: "pertanto", es: "por consiguiente", pl: "zatem" },
  },
  {
    lemma: "hinc", grammar: "adv.", category: "grammatica", grammatica: true,
    match: ["hinc"],
    t: { en: "hence", de: "hieraus", nl: "hieruit", no: "herav", fr: "d'où", it: "di qui", es: "de aquí", pl: "stąd" },
  },
  {
    lemma: "hujus (partis)", grammar: "pron., gen. of hic", category: "grammatica", grammatica: true,
    match: ["hujus"],
    t: { en: "of this (part)", de: "dieses (Teils)", nl: "van dit (deel)", no: "av denne (delen)", fr: "de cette (partie)", it: "di questa (parte)", es: "de esta (parte)", pl: "tej (części)" },
  },
];
