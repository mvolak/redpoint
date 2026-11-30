import { fromRedcordCom, proposal, sourceFrom } from "@redcord/content";

/**
 * Page copy records. Everything marked `proposal` is new Czech copy written for the review
 * prototype and needs native-speaker review and owner approval. `pending` copy is taken from
 * the current redcord.cz and needs validation.
 */
export const homeCopy = {
  hero: {
    title: "Redcord vybavení. Neurac metoda. Podpora pro vaši praxi.",
    lead: "Vybavení Redcord dodáváme, instalujeme a servisujeme pro fyzioterapeutická pracoviště, trenéry i jednotlivce. K němu nabízíme vzdělávání v metodě Neurac a programu Redcord Active.",
    services: ["Dodávka a instalace vybavení", "Technické kontroly a servis", "Kurzy Neurac a Redcord Active"],
    source: proposal("Pracovní titulek ze zadání. Zmínku o místním zastoupení doplnit až po schválení."),
  },
  audiences: {
    title: "Pro koho je Redcord",
    source: proposal(),
  },
  equipment: {
    title: "Vybavení přizpůsobené vašemu prostoru",
    lead: "Veškeré vybavení, které dodáváme, na přání klienta také instalujeme. Řešení vždy přizpůsobíme vašim potřebám a možnostem.",
    source: sourceFrom("/vybaveni/", "pending", "Druhá věta převzata ze stávajícího webu."),
  },
  method: {
    title: "Vybavení a metoda nejsou totéž",
    body: [
      "Redcord® je závěsný systém — vybavení, které se využívá ve fyzioterapii i v tréninku.",
      "Neurac® je terapeutický přístup, který s vybavením Redcord pracuje. Fyzioterapeuti a lékaři se jej učí ve strukturovaných kurzech Neurac 1–3.",
    ],
    source: proposal("Formulace vztahu vybavení a metody vyžaduje odborné schválení. Bez tvrzení o účinnosti."),
  },
  installation: {
    title: "Instalace, zaškolení a pravidelné kontroly",
    lead: "Zaškolení v bezpečném používání zařízení probíhá vždy s montáží nového vybavení. Pro instalované vybavení zajišťujeme bezpečnostně technické kontroly.",
    source: sourceFrom("/bezpecnost/", "pending", "Sloučeno ze stránek bezpečnost a kontakt."),
  },
  clinic: {
    title: "Referenční pracoviště Redpoint Clinic CZ",
    lead: "Rehabilitační, vzdělávací a tréninkové centrum, kde se vybavení Redcord denně používá a kde probíhá část kurzů.",
    source: sourceFrom("/", "pending"),
  },
} as const;

/** Equipment system facts from the manufacturer, rewritten in Czech. */
export const equipmentSystemCopy = {
  title: "Jak systém Redcord funguje",
  body: [
    "Redcord je závěsný systém z Norska pro rehabilitaci, cvičení a pohybový trénink. Výrobce ho vyvíjí přes 35 let a navrhuje pro každodenní profesionální provoz.",
    "Sestava se skládá z lan, závěsů, popruhů, elastických lan a závěsných bodů. Může nést část hmotnosti těla, nebo naopak vytvořit kontrolovanou nestabilitu.",
    "Náročnost cvičení se mění výškou závěsu, zatížením, mírou opory a nestability nebo samotným pohybem. Stejné vybavení tak poslouží v terapii i v tréninku.",
  ],
  source: fromRedcordCom("/redcord-equipment", "Délka vývoje se na redcord.com liší (35+ let na úvodní stránce, 30+ let v FAQ)."),
} as const;

/** Mounting requirements from the manufacturer (redcord.com/redcord-equipment). */
export const installationCopy = {
  title: "Na co myslet před instalací",
  requirements: [
    "Vybavení se kotví jen do pevného betonového stropu nebo do nosných dřevěných trámů.",
    "Nekotví se do sádrokartonu, podhledových panelů, pórobetonu ani do tvárnic z lehčeného kameniva.",
    "Předem je nutné ověřit, že strop zatížení unese.",
    "Před montáží je třeba přečíst návod k použití (IFU) daného výrobku.",
  ],
  heights:
    "Redcord Trainer se dodává se sadou pro zavěšení do betonového i dřevěného stropu, standardně pro stropy do výšky 266 cm. Pro vyšší místnosti existují prodlužovací sady: 120540 pro 266–327 cm, nebo 120540 spolu se 120541 pro 328–427 cm.",
  source: fromRedcordCom("/redcord-equipment", "Bezpečnostní údaje výrobce. Postup montáže AHAMA a požadavky na prostor doplní vlastník."),
} as const;

/** Neurac method explained from the manufacturer's facts. No efficacy claims of our own. */
export const neuracCopy = {
  what: {
    title: "Co je Neurac",
    body: [
      "Název Neurac vychází z anglického Neuromuscular Activation, tedy neuromuskulární aktivace.",
      "Jde o strukturovaný postup, kterým fyzioterapeuti a další zdravotníci hodnotí pohyb, hledají jeho slabé články a podle nich vedou léčbu na vybavení Redcord. Cílem je provést člověka od bolesti a omezené funkce k jistotě, kontrole a lepšímu pohybu.",
    ],
  },
  steps: {
    title: "Jak terapie probíhá",
    items: [
      { title: "Vyšetření pohybu", text: "Terapeut sleduje, jak tělo pohyb řídí, ne jen to, kde bolí." },
      { title: "Hledání slabých článků", text: "Testování Neurac ukáže, kde pohybový řetězec nefunguje, jak by měl." },
      {
        title: "Léčba na správné úrovni",
        text: "Cvičení odpovídá funkční úrovni konkrétního člověka. Vybavení Redcord umožňuje tělo odlehčit i vytvořit kontrolovanou nestabilitu.",
      },
      { title: "Postupná progrese", text: "Cvičení se upravuje individuálně a postupně ztěžuje." },
    ],
  },
  areas: {
    title: "Kde se Neurac využívá",
    items: [
      "Bolesti a omezení pohybu v oblasti zad, pánve, šíje a ramen",
      "Kyčle, kolena a dolní končetiny",
      "Rehabilitace po operaci a návrat k běžným činnostem",
      "Neurologická rehabilitace včetně stavů po cévní mozkové příhodě",
      "Těhotenství a poporodní období",
      "Skolióza u dospívajících",
      "Pohyb dětí formou hry",
      "Rovnováha a soběstačnost seniorů",
      "Sportovci, prevence zranění a návrat ke sportu",
    ],
  },
  research: {
    title: "Výzkum",
    text: "Výrobce uvádí 12 systematických přehledů a metaanalýz, 65 randomizovaných kontrolovaných studií a 73 experimentálních studií. Celkem eviduje přes 130 publikací o závěsném cvičení, neuromuskulární aktivaci a klinickém využití.",
  },
  equipment:
    "Neurac se provádí na vybavení Redcord, nejčastěji na sestavě Redcord Workstation. Redcord je vybavení, Neurac je metoda a vzdělávání, jak ho používat.",
  cnp: {
    title: "Co znamená Certified Neurac® Practitioner",
    body: [
      "Certified Neurac Practitioner (CNP) je terapeut, který prošel celou terapeutickou cestou Neurac a složil praktickou zkoušku CNP. Po ní získává diplom CNP.",
      "Každý stupeň kurzu zahrnuje teorii, praktická cvičení a ověření kompetencí a končí certifikátem. Praktická výuka probíhá vždy prezenčně, pod vedením schváleného instruktora.",
    ],
  },
  source: fromRedcordCom(
    "/neurac",
    "Výzkumná čísla uvádí výrobce, jednotlivé studie nejmenuje. AHAMA je oficiální distributor Redcord AS přes 20 let a tvrzení výrobce smí používat (V. Volák, 30. 11. 2026). Oblasti použití podle redcord.com/applications.",
  ),
} as const;

/**
 * Czech course structure (what the site follows) next to the international one on redcord.com.
 * For comparison only (decision 30 Nov 2026); shown to reviewers, not to visitors.
 */
export const curriculumComparison = {
  neurac: [
    {
      cz: "Neurac 1 — základní principy cvičení v labilním prostředí, 3 dny",
      intl: "NEURAC 1 Therapy Basic — testování, léčba a klinické uvažování; bederní páteř a šíje",
    },
    {
      cz: "Neurac 2 — tři dvoudenní kurzy: Lower Body, Upper Body, Vibrace",
      intl: "NEURAC 2 Therapy Advanced — stejné principy na horních a dolních končetinách",
    },
    {
      cz: "Neurac 3 — 3 dny; podmínkou praxe na Workstation, práce se Stimula a angličtina",
      intl: "NEURAC 3 Therapy Pro — přizpůsobení testování a léčby individuálním potřebám",
    },
    { cz: "Certified Neurac Practitioner", intl: "Praktická zkouška CNP, po ní diplom CNP" },
  ],
  active: [
    { cz: "Redcord Active Intro", intl: "NEURAC Exercise Basic — individuální a skupinový trénink" },
    {
      cz: "Redcord Active Advanced — Movement Screen, kinetické řetězce, nápravná cvičení",
      intl: "NEURAC Exercise Advanced — screening a testování, nápravná cvičení, trénink ve více závěsech",
    },
    {
      cz: "Redcord Active Pro — zkouška, certifikát Redcord Active Specialist",
      intl: "NEURAC Exercise Specialist (NES) — praktická zkouška, diplom NES",
    },
  ],
  source: fromRedcordCom("/webinars-and-courses", "Jen pro srovnání. Web se řídí českou verzí."),
} as const;
