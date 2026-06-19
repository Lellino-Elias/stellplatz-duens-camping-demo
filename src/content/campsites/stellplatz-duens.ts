import type { CampsiteConfig } from "../types";

const IMG = "/campsites/stellplatz-duens";

const stellplatzDuens: CampsiteConfig = {
  name: "Stellplatz Düns",
  shortName: "Düns",
  slug: "stellplatz-duens",
  ort: "Düns",
  region: "Vorarlberg",
  brandKind: "Wohnmobil-Stellplatz",
  regionLong: "Region Dreiklang · Walgau · Vorarlberg",

  heroVariant: "center",

  claim: "Stell dich in den Dreiklang",
  claimEmphasis: "den Dreiklang",
  emailDetail: "euer kleiner Stellplatz auf 753 Metern über dem Walgau",
  intro:
    "Ein kleiner Wohnmobil-Stellplatz auf 753 Metern, eingebettet zwischen Rätikon und Walserkamm. Wasser, Strom und viel Ruhe — bleib auf der Durchreise oder so lange, wie es dir gefällt.",

  logo: { src: `${IMG}/logo.png`, alt: "Stellplatz Düns Logo" },

  statement: {
    text: "Hier geht es nicht um höher, schneller, weiter — sondern um das gute Gefühl, richtig zu stehen.",
    emphasis: "richtig zu stehen",
  },

  pillars: [
    {
      title: "Auf der Sonnenseite",
      text: "Auf 753 Metern liegt Düns auf der Sonnenseite des Walgaus — Bergluft, Weitblick und viel Ruhe.",
      image: { src: `${IMG}/sonnenseite.webp`, alt: "Abendsonne über den Sonnenhängen des Walgaus bei Düns" },
    },
    {
      title: "Rauf mit der Seilbahn",
      text: "Die Pendelbahn Schnifis bringt dich gemütlich nach oben — den Ausblick erledigt dann der Berg.",
      image: { src: `${IMG}/seilbahn.webp`, alt: "Pendelbahn Schnifis der Region Dreiklang über blühenden Wiesen" },
    },
    {
      title: "Einkehren im Dorf",
      text: "Kleine Gasthäuser warten rund um den Platz — das Dörfle und das Henslerstüble kochen ehrlich regional.",
      image: { src: `${IMG}/doerfle.webp`, alt: "Das Dörfle in Düns mit Gastgarten" },
    },
  ],

  usps: [
    "Keine Mindeststelldauer",
    "Keine Stornogebühren",
    "Wasser, Abwasser & Strom",
    "Gästekarte gratis dabei",
    "Wandern & Biken ab Platz",
  ],

  trust: {
    heading: "Lässig, ruhig und unkompliziert",
    headingEmphasis: "unkompliziert",
    intro:
      "Ruhig gelegen zwischen Wander- und Bikewegen, mit allem, was du brauchst — und ohne Schnickschnack. Gäste bewerten den Stellplatz mit 4,8 von 5 bei 143 Bewertungen.",
  },

  awards: [],

  saison: { von: "April", bis: "November" },

  hero: {
    aerial: { src: `${IMG}/hero.webp`, alt: "Gipfelkreuz über dem Nebelmeer im Walgau bei Düns" },
  },

  camping: {
    heading: "Einfach gut stehen",
    intro:
      "Wasser, Abwasser und Strom sind da, gebucht wird vorab oder ganz spontan vor Ort — ohne Mindeststelldauer und ohne Stornogebühren. Drumherum nur Ruhe, Bergluft und Weitblick.",
    features: [
      {
        title: "Ankommen, solange du magst",
        text: "Hoch über dem Walgau, mit Abendlicht und Bergluft — hier darfst du bleiben, so lange es dir gefällt.",
        image: { src: `${IMG}/abendlicht.webp`, alt: "Abendstimmung über einer Alpe hoch über dem Walgau" },
      },
      {
        title: "Der Hensler ruft",
        text: "Der Hausberg ist zu Fuß oder mit dem Bus erreichbar — oben warten Sonnenterrasse und Henslerstüble.",
        image: { src: `${IMG}/hensler.webp`, alt: "Sonnenterrasse am Hensler mit Blick über den Walgau" },
      },
      {
        title: "Berge ringsum",
        text: "Rätikon, Walserkamm und die Gipfel des Walgaus rahmen den Platz — Bergpanorama, wohin du blickst.",
        image: { src: `${IMG}/panorama.webp`, alt: "Bergpanorama von Rätikon bis Walserkamm rund um Düns" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg nach Düns",
    modes: [
      { title: "Mit dem Wohnmobil", text: "Über die A14 bis Feldkirch oder Bludenz, dann hinauf ins Walgau nach Düns — die letzten Kilometer sind gut beschildert." },
      { title: "Mit Bus & Bahn", text: "Bahnhof Feldkirch oder Bludenz, weiter mit dem Landbus ins Walgau — mit der Gästekarte fährst du gratis." },
      { title: "Vor Ort unterwegs", text: "Die Buslinie 75A verbindet Schnifis und Dünserberg im Zwei-Stunden-Takt." },
    ],
  },

  galerie: {
    heading: "Eindrücke aus Düns",
    headingEmphasis: "Düns",
    intro: "Ein paar Aufnahmen aus der Region Dreiklang.",
    tag: "April bis November",
    images: [],
  },

  booking: {
    heading: "Dein Stehplatz in Düns wartet",
    headingEmphasis: "in Düns",
    intro:
      "Sag uns Zeitraum und Personenzahl — wir melden uns persönlich zurück. Vorab buchen oder spontan vorbeikommen, beides geht.",
    pricesArePlaceholder: true,
    priceNote:
      "Richtpreise pro Nacht — auf der Website sind keine Preise angegeben, bitte bestätigen. Ortstaxe nicht enthalten.",
    highlight: {
      title: "Ganz ohne Bindung",
      text: "Keine Mindeststelldauer, keine Stornogebühren — du bleibst, solange es dir gefällt.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 28, perExtraGuest: 5 },
      { id: "strom", label: "Stellplatz mit Strom", perNight: 34, perExtraGuest: 5 },
    ],
  },

  kontakt: {
    coords: { lat: 47.220454, lng: 9.722459 },
    tel: "+43 670 6046660",
    telHref: "tel:+436706046660",
    mail: "stellplatz@duens.at",
    facebook: "https://www.facebook.com/stellplatz.duns",
    adresse: "Dorfstraße 95 · 6822 Düns · Vorarlberg",
  },

  languages: ["DE"],

  nav: [
    { label: "Stellplatz", href: "#camping" },
    { label: "Lage & Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
  ],
};

export default stellplatzDuens;
