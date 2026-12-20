/* ==========================================================================
   CERLAMIC — Interactive Catalog, Mega Drawers, Swatches, Calculator & Cart
   100% Pure Vanilla JavaScript
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Category Hero Views
     ------------------------------------------------------------------------ */
  const CATEGORY_VIEWS = {
    sale: {
      title: "AKCIJA",
      breadcrumb: "Akcija",
      heroImg: "images/hero-showroom.jpg",
      desc: "Uštedite do 40% na odabrane evropske porcelanske i keramičke pločice u Cerlamic kolekciji. Naše ekskluzivne površine za kupatila, kuhinje, dnevne boravke i eksterijere spajaju arhitektonsku preciznost i dugotrajnu otpornost. Poručite online uz brzu dostavu širom Srbije ili posetite naš salon za besplatne uzorke i savete dizajnera."
    },
    all: {
      title: "KERAMIKA I KAMEN",
      breadcrumb: "Sve pločice",
      heroImg: "images/showroom-samples.jpg",
      desc: "Otkrijte kompletnu kolekciju italijanskih porcelanskih pločica, ručno rađene Zellige keramike, prirodnog travertina, teraco površina i bazenskih mozaika. Pažljivo odabrani formati i teksture za savremenu rezidencijalnu i komercijalnu arhitekturu."
    },
    pool: {
      title: "PLOČICE ZA BAZENE",
      breadcrumb: "Eksterijer i bazeni / Pločice za bazene",
      heroImg: "images/hero-pool.jpg",
      desc: "Pločice stvorene za bazene i mokre zone — dizajnirane da izgledaju besprekorno pod vodom i otporne na hlor, UV zračenje i smrzavanje. Istražite staklene mozaike, protivklizni porcelan i prirodni kamen za dugotrajan luksuzni završetak."
    },
    stone: {
      title: "PRIRODNI KAMEN",
      breadcrumb: "Prirodni kamen",
      heroImg: "images/sustainability.jpg",
      desc: "Autentične ploče i pločice od prirodnog travertina, bazalta i kvarcita iz evropskih kamenoloma. Svaki komad nosi jedinstvenu mineralnu strukturu i prirodnu patinu koja prostoru daje trajnu arhitektonsku vrednost."
    },
    slabs: {
      title: "VELIKE PLOČE",
      breadcrumb: "Velike ploče (Slabs)",
      heroImg: "images/service-3d.jpg",
      desc: "Sinterovani kamen i porcelanske ploče velikih dimenzija (120×240 cm i više) za neprekidne zidne površine, kuhinjska ostrva, radne ploče i fasade sa minimalnim brojem spojeva."
    },
    collections: {
      title: "KOLEKCIJE",
      breadcrumb: "Kolekcije",
      heroImg: "images/showroom-studio.jpg",
      desc: "Kuratirane serije nastale u saradnji sa vodećim italijanskim fabrikama. Usklađene palete zemljanih tonova, mineralnih sivih nijansi i taktilnih reljefa za jednostavnu kombinaciju u svakom projektu."
    }
  };

  /* ------------------------------------------------------------------------
     2. Curated Ceramics & Stone Product Data (12 Products with Swatches)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: "vero-terra",
      name: "VERO TERRA 60×60 MAT",
      price: 58,
      oldPrice: 82,
      sale: true,
      bestseller: 1,
      isNew: false,
      categories: ["all", "sale", "tiles", "collections"],
      applications: ["Zid kupatila", "Pod kupatila", "Pod kuhinje", "Podne pločice", "Zidne pločice", "Komercijalni pod"],
      material: "Porcelan",
      look: "Mat minimal",
      dimensions: "60 × 60 cm · Debljina 9,5 mm",
      finish: "Mat R10 protivklizna",
      origin: "Italija",
      desc: "Topla zemljana terakota u rektifikovanom mat porcelanu sa suptilnom mineralnom granulacijom. Idealna za mediteranske i savremene minimalističke enterijere.",
      swatches: [
        { name: "Terakota", hex: "#9c5e3c", colorGroup: "Terakota", img: "images/tile-terra.jpg", filter: "none" },
        { name: "Siva Golub", hex: "#989a99", colorGroup: "Siva", img: "images/tile-gray.jpg", filter: "none" },
        { name: "Pesak", hex: "#cbb59d", colorGroup: "Bež", img: "images/tile-travertine.jpg", filter: "brightness(1.02) saturate(0.9)" },
        { name: "Žalfija", hex: "#8e968c", colorGroup: "Zelena", img: "images/tile-gray.jpg", filter: "sepia(0.18) hue-rotate(65deg) saturate(0.85)" },
        { name: "Oker Glina", hex: "#a67d57", colorGroup: "Terakota", img: "images/tile-terra.jpg", filter: "hue-rotate(14deg) brightness(1.08) saturate(0.85)" },
        { name: "Bazalt", hex: "#464342", colorGroup: "Crna", img: "images/tile-basalt.jpg", filter: "none" }
      ]
    },
    {
      id: "vero-grigio",
      name: "VERO GRIGIO 60×60 MAT",
      price: 59,
      oldPrice: 79,
      sale: true,
      bestseller: 2,
      isNew: false,
      categories: ["all", "sale", "tiles", "collections"],
      applications: ["Zid kupatila", "Pod kupatila", "Komercijalni pod", "Pod kuhinje", "Podne pločice", "Zidne pločice", "Tuš kabina"],
      material: "Porcelan",
      look: "Mat minimal",
      dimensions: "60 × 60 cm · Debljina 9,5 mm",
      finish: "Svilenkasti mat R10",
      origin: "Italija",
      desc: "Neutralna arhitektonska siva porcelanska pločica sa finim mineralnim zrnom. Pruža mirnu, ujednačenu podlogu za kupatila, dnevne zone i poslovne prostore.",
      swatches: [
        { name: "Siva Mat", hex: "#9b9d9c", colorGroup: "Siva", img: "images/tile-gray.jpg", filter: "none" },
        { name: "Terakota", hex: "#9c5e3c", colorGroup: "Terakota", img: "images/tile-terra.jpg", filter: "none" },
        { name: "Svetli Kamen", hex: "#d6d4cf", colorGroup: "Bež", img: "images/tile-gray.jpg", filter: "brightness(1.2) contrast(0.92)" },
        { name: "Magla Plava", hex: "#b8c7cf", colorGroup: "Plava", img: "images/tile-gray.jpg", filter: "hue-rotate(175deg) saturate(0.65) brightness(1.08)" },
        { name: "Antracit", hex: "#434241", colorGroup: "Crna", img: "images/tile-basalt.jpg", filter: "brightness(1.08)" }
      ]
    },
    {
      id: "zellige-smeraldo",
      name: "ZELLIGE SMERALDO 10×10",
      price: 74,
      oldPrice: 98,
      sale: true,
      bestseller: 3,
      isNew: true,
      categories: ["all", "sale", "tiles", "collections"],
      applications: ["Zid kupatila", "Kuhinjski zid", "Zidne pločice", "Tuš kabina"],
      material: "Keramika",
      look: "Zellige ručni rad",
      dimensions: "10 × 10 cm · Ručna glazura",
      finish: "Sjajna zanatska glazura",
      origin: "Španija",
      desc: "Dekorativne ručno glazirane keramičke pločice u tonovima žalfije i slonovače sa autentičnim geometrijskim motivima i organskom refleksijom svetlosti.",
      swatches: [
        { name: "Žalfija Motiv", hex: "#7e9285", colorGroup: "Zelena", img: "images/tile-zellige.jpg", filter: "none" },
        { name: "Okean Glazura", hex: "#4c727d", colorGroup: "Plava", img: "images/tile-zellige.jpg", filter: "hue-rotate(55deg) saturate(1.1)" },
        { name: "Topla Glina", hex: "#b08469", colorGroup: "Terakota", img: "images/tile-zellige.jpg", filter: "sepia(0.45) saturate(1.1)" },
        { name: "Slonovača", hex: "#dfd9ce", colorGroup: "Bež", img: "images/tile-zellige.jpg", filter: "saturate(0.25) brightness(1.14)" }
      ]
    },
    {
      id: "travertino-romano",
      name: "TRAVERTINO ROMANO 60×120",
      price: 89,
      oldPrice: 118,
      sale: true,
      bestseller: 4,
      isNew: false,
      categories: ["all", "sale", "stone", "slabs", "collections"],
      applications: ["Zid kupatila", "Pod kupatila", "Pod kuhinje", "Podne pločice", "Zidne pločice", "Komercijalni pod"],
      material: "Travertin",
      look: "Prirodni kamen",
      dimensions: "60 × 120 cm · Rektifikovano",
      finish: "Brušeni mat (Honed)",
      origin: "Italija",
      desc: "Prirodni rimski travertin toplih bež-peščanih tonova sa izraženim horizontalnim venama. Donosi bezvremensku mediteransku eleganciju velikog formata.",
      swatches: [
        { name: "Rimska Bež", hex: "#cfc2af", colorGroup: "Bež", img: "images/tile-travertine.jpg", filter: "none" },
        { name: "Srebrni Travertin", hex: "#a8a59e", colorGroup: "Siva", img: "images/tile-travertine.jpg", filter: "saturate(0.2) brightness(0.95)" },
        { name: "Topli Orah", hex: "#9b846e", colorGroup: "Terakota", img: "images/tile-travertine.jpg", filter: "brightness(0.84) saturate(1.25)" }
      ]
    },
    {
      id: "sentiero-basalto",
      name: "SENTIERO BASALTO 60×120",
      price: 94,
      oldPrice: null,
      sale: false,
      bestseller: 5,
      isNew: true,
      categories: ["all", "stone", "slabs", "outdoor"],
      applications: ["Pod kupatila", "Komercijalni pod", "Podne pločice", "Zidne pločice", "Bazeni i terase"],
      material: "Prirodni kamen",
      look: "Bazalt",
      dimensions: "60 × 120 cm · Debljina 10 mm",
      finish: "Prirodni vulkanski reljef R11",
      origin: "Italija",
      desc: "Duboki vulkanski bazalt tamnog antracit tona sa finim kristalnim odsjajem. Izuzetne čvrstoće, pogodan za zahtevne enterijere, terase i komercijalne površine.",
      swatches: [
        { name: "Vulkanski Antracit", hex: "#353433", colorGroup: "Crna", img: "images/tile-basalt.jpg", filter: "none" },
        { name: "Kvarcit Siva", hex: "#767675", colorGroup: "Siva", img: "images/tile-basalt.jpg", filter: "brightness(1.55) contrast(0.9)" },
        { name: "Dimljena Bronza", hex: "#5a4d44", colorGroup: "Terakota", img: "images/tile-basalt.jpg", filter: "sepia(0.32) brightness(1.12)" }
      ]
    },
    {
      id: "laguna-pool-mosaic",
      name: "LAGUNA POOL MOSAIC 5×5",
      price: 78,
      oldPrice: 96,
      sale: true,
      bestseller: 6,
      isNew: true,
      categories: ["all", "sale", "pool", "outdoor", "tiles"],
      applications: ["Bazeni i terase", "Zid kupatila", "Tuš kabina", "Zidne pločice"],
      material: "Stakleni mozaik",
      look: "Bazenski mozaik",
      dimensions: "30 × 30 cm mreža (5×5 cm kockice)",
      finish: "Vodootporna sjajna glazura",
      origin: "Španija",
      desc: "Luksuzni bazenski mozaik u nijansama jadranskog plavetnila i dubokog petroleja. Otporan na hemikalije, mraz i stalnu potopljenost, sa bogatom igrom svetlosti pod vodom.",
      swatches: [
        { name: "Okean Plava", hex: "#3d6a7a", colorGroup: "Plava", img: "images/tile-pool.jpg", filter: "none" },
        { name: "Smaragd Bazen", hex: "#386f67", colorGroup: "Zelena", img: "images/tile-pool.jpg", filter: "hue-rotate(-32deg) saturate(1.05)" },
        { name: "Ponoćni Kobalt", hex: "#28415c", colorGroup: "Plava", img: "images/tile-pool.jpg", filter: "hue-rotate(24deg) brightness(0.84)" },
        { name: "Ledena Tirkiz", hex: "#6ea4b0", colorGroup: "Plava", img: "images/tile-pool.jpg", filter: "brightness(1.22) saturate(0.9)" }
      ]
    },
    {
      id: "venezia-terrazzo",
      name: "VENEZIA TERRAZZO 60×60",
      price: 68,
      oldPrice: 88,
      sale: true,
      bestseller: 7,
      isNew: false,
      categories: ["all", "sale", "tiles", "collections"],
      applications: ["Pod kupatila", "Zid kupatila", "Pod kuhinje", "Kuhinjski zid", "Podne pločice", "Komercijalni pod"],
      material: "Teraco",
      look: "Teraco",
      dimensions: "60 × 60 cm · Debljina 10 mm",
      finish: "Brušeni mat (Honed)",
      origin: "Italija",
      desc: "Savremeni venecijanski teraco sa kremastom kamenom bazom i fino rasutim granulama antracita, oker kamena i toplog mermera. Bezvremenski karakter za kupatila i kuhinje.",
      swatches: [
        { name: "Krem Klasik", hex: "#dcd4c8", colorGroup: "Bež", img: "images/tile-terrazzo.jpg", filter: "none" },
        { name: "Siva Venecija", hex: "#aba9a4", colorGroup: "Siva", img: "images/tile-terrazzo.jpg", filter: "saturate(0.18) brightness(0.9)" },
        { name: "Topla Terakota", hex: "#c6a791", colorGroup: "Terakota", img: "images/tile-terrazzo.jpg", filter: "sepia(0.28) saturate(1.25) brightness(0.95)" }
      ]
    },
    {
      id: "pietra-aqua-outdoor",
      name: "PIETRA AQUA OUTDOOR 60×60",
      price: 64,
      oldPrice: null,
      sale: false,
      bestseller: 8,
      isNew: true,
      categories: ["all", "pool", "outdoor", "stone"],
      applications: ["Bazeni i terase", "Podne pločice", "Komercijalni pod"],
      material: "Porcelan",
      look: "Prirodni kamen",
      dimensions: "60 × 60 cm · Debljina 20 mm (spoljna)",
      finish: "Strukturirani R11 protivklizni",
      origin: "Italija",
      desc: "Eksterijerski porcelan debljine 20 mm za rubove bazena, dvorišne staze i otvorene terase. Maksimalna otpornost na klizanje i ekstremne vremenske uslove.",
      swatches: [
        { name: "Peščani Kamen", hex: "#cbbfa9", colorGroup: "Bež", img: "images/tile-travertine.jpg", filter: "contrast(1.06) brightness(0.97)" },
        { name: "Sivi Kvarcit", hex: "#8c8d8b", colorGroup: "Siva", img: "images/tile-gray.jpg", filter: "contrast(1.12) brightness(0.92)" },
        { name: "Antracit Terasa", hex: "#3d3c3b", colorGroup: "Crna", img: "images/tile-basalt.jpg", filter: "brightness(1.05)" }
      ]
    },
    {
      id: "cotto-toscano",
      name: "COTTO TOSCANO 20×20",
      price: 54,
      oldPrice: 72,
      sale: true,
      bestseller: 9,
      isNew: false,
      categories: ["all", "sale", "tiles", "outdoor"],
      applications: ["Pod kuhinje", "Kuhinjski zid", "Podne pločice", "Zidne pločice", "Bazeni i terase"],
      material: "Keramika",
      look: "Mat minimal",
      dimensions: "20 × 20 cm · Prirodna ivica",
      finish: "Taktilna prirodna glina",
      origin: "Italija",
      desc: "Autentična toskanska terakota toplih opeka nijansi za kuhinje, tremove i rustično-moderne prostore sa izraženom taktilnom toplinom.",
      swatches: [
        { name: "Toskana Opeka", hex: "#9b5638", colorGroup: "Terakota", img: "images/tile-terra.jpg", filter: "contrast(1.08) saturate(1.12)" },
        { name: "Svetla Glina", hex: "#c39476", colorGroup: "Bež", img: "images/tile-terra.jpg", filter: "brightness(1.22) saturate(0.75)" },
        { name: "Pečena Sijena", hex: "#78412b", colorGroup: "Terakota", img: "images/tile-terra.jpg", filter: "brightness(0.8) contrast(1.1)" }
      ]
    },
    {
      id: "monolith-slab-120",
      name: "MONOLITH SINTERED SLAB 120×240",
      price: 135,
      oldPrice: null,
      sale: false,
      bestseller: 10,
      isNew: true,
      categories: ["all", "slabs", "stone", "collections"],
      applications: ["Zid kupatila", "Kuhinjski zid", "Komercijalni pod", "Zidne pločice", "Podne pločice"],
      material: "Porcelan",
      look: "Bazalt",
      dimensions: "120 × 240 cm · Debljina 6 mm / 12 mm",
      finish: "Arhitektonski mat",
      origin: "Italija",
      desc: "Sinterovana kamena ploča velikog formata za radne ploče, kuhinjska ostrva, kamine i bezfugne zidne obloge u luksuznim enterijerima.",
      swatches: [
        { name: "Obsidian Mat", hex: "#2f2e2d", colorGroup: "Crna", img: "images/tile-basalt.jpg", filter: "contrast(1.08)" },
        { name: "Beton Siva", hex: "#939594", colorGroup: "Siva", img: "images/tile-gray.jpg", filter: "contrast(1.05)" },
        { name: "Travertin Veliki", hex: "#cfc2ae", colorGroup: "Bež", img: "images/tile-travertine.jpg", filter: "none" }
      ]
    },
    {
      id: "azzurro-pool-glass",
      name: "AZZURRO POOL GLASS 2.5×2.5",
      price: 86,
      oldPrice: null,
      sale: false,
      bestseller: 11,
      isNew: false,
      categories: ["all", "pool", "outdoor"],
      applications: ["Bazeni i terase", "Tuš kabina", "Zid kupatila"],
      material: "Stakleni mozaik",
      look: "Bazenski mozaik",
      dimensions: "31,5 × 31,5 cm mreža (2,5×2,5 cm)",
      finish: "Iridescentni sjaj",
      origin: "Italija",
      desc: "Fini stakleni mozaik za spa centre, bazene i walk-in tuš kabine. Blago prelamanje svetlosti stvara kristalno čistu nijansu vode.",
      swatches: [
        { name: "Smaragd Tirkiz", hex: "#3d7a74", colorGroup: "Zelena", img: "images/tile-pool.jpg", filter: "hue-rotate(-26deg) brightness(1.08)" },
        { name: "Mediteran Plava", hex: "#3c697b", colorGroup: "Plava", img: "images/tile-pool.jpg", filter: "none" },
        { name: "Duboki Safir", hex: "#274566", colorGroup: "Plava", img: "images/tile-pool.jpg", filter: "hue-rotate(28deg) brightness(0.82)" }
      ]
    },
    {
      id: "milano-terrazzo-slab",
      name: "MILANO TERRAZZO SLAB 120×120",
      price: 112,
      oldPrice: 138,
      sale: true,
      bestseller: 12,
      isNew: true,
      categories: ["all", "sale", "slabs", "collections"],
      applications: ["Pod kupatila", "Pod kuhinje", "Komercijalni pod", "Podne pločice", "Zidne pločice"],
      material: "Teraco",
      look: "Teraco",
      dimensions: "120 × 120 cm · Rektifikovano",
      finish: "Satenski brušeni mat",
      origin: "Italija",
      desc: "Veliki format teraco ploča sa finom mineralnom strukturom za prostrane dnevne boravke, galerije, hotele i boutique maloprodajne objekte.",
      swatches: [
        { name: "Milano Slonovača", hex: "#dfd8cc", colorGroup: "Bež", img: "images/tile-terrazzo.jpg", filter: "brightness(1.04)" },
        { name: "Grigio Teraco", hex: "#9c9a95", colorGroup: "Siva", img: "images/tile-terrazzo.jpg", filter: "saturate(0.15) brightness(0.86)" }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     3. Left Mega Drawer Definitions (Matches Screenshots 4, 11, 12, 13, 14)
     ------------------------------------------------------------------------ */
  const DRAWER_MENUS = {
    tiles: {
      title: "Pločice",
      items: [
        { label: "Sve pločice", action: { type: "category", value: "all" } },
        { label: "Noviteti", action: { type: "sort", value: "newest" } },
        { label: "Najprodavanije", action: { type: "sort", value: "bestselling" } },
        {
          label: "Po prostoriji",
          submenu: [
            { label: "Zid kupatila", action: { type: "filter", facet: "app", value: "Zid kupatila" } },
            { label: "Pod kupatila", action: { type: "filter", facet: "app", value: "Pod kupatila" } },
            { label: "Kuhinjski zid", action: { type: "filter", facet: "app", value: "Kuhinjski zid" } },
            { label: "Pod kuhinje", action: { type: "filter", facet: "app", value: "Pod kuhinje" } },
            { label: "Tuš kabina", action: { type: "filter", facet: "app", value: "Tuš kabina" } },
            { label: "Komercijalni pod", action: { type: "filter", facet: "app", value: "Komercijalni pod" } }
          ]
        },
        {
          label: "Po materijalu",
          submenu: [
            { label: "Porcelan", action: { type: "filter", facet: "material", value: "Porcelan" } },
            { label: "Keramika", action: { type: "filter", facet: "material", value: "Keramika" } },
            { label: "Prirodni kamen", action: { type: "filter", facet: "material", value: "Prirodni kamen" } },
            { label: "Travertin", action: { type: "filter", facet: "material", value: "Travertin" } },
            { label: "Teraco", action: { type: "filter", facet: "material", value: "Teraco" } },
            { label: "Stakleni mozaik", action: { type: "filter", facet: "material", value: "Stakleni mozaik" } }
          ]
        },
        {
          label: "Po izgledu",
          submenu: [
            { label: "Mat minimal", action: { type: "filter", facet: "look", value: "Mat minimal" } },
            { label: "Prirodni kamen", action: { type: "filter", facet: "look", value: "Prirodni kamen" } },
            { label: "Zellige ručni rad", action: { type: "filter", facet: "look", value: "Zellige ručni rad" } },
            { label: "Teraco", action: { type: "filter", facet: "look", value: "Teraco" } },
            { label: "Bazalt", action: { type: "filter", facet: "look", value: "Bazalt" } },
            { label: "Bazenski mozaik", action: { type: "filter", facet: "look", value: "Bazenski mozaik" } }
          ]
        },
        {
          label: "Po boji",
          submenu: [
            { label: "Terakota", action: { type: "filter", facet: "color", value: "Terakota" } },
            { label: "Siva", action: { type: "filter", facet: "color", value: "Siva" } },
            { label: "Bež", action: { type: "filter", facet: "color", value: "Bež" } },
            { label: "Zelena", action: { type: "filter", facet: "color", value: "Zelena" } },
            { label: "Plava", action: { type: "filter", facet: "color", value: "Plava" } },
            { label: "Crna", action: { type: "filter", facet: "color", value: "Crna" } }
          ]
        }
      ]
    },
    stone: {
      title: "Prirodni kamen",
      items: [
        { label: "Sav prirodni kamen", action: { type: "category", value: "stone" } },
        { label: "Pločice od prirodnog kamena", action: { type: "filter", facet: "material", value: "Prirodni kamen" } },
        { label: "Travertin ploče i pločice", action: { type: "filter", facet: "material", value: "Travertin" } }
      ]
    },
    outdoor: {
      title: "Eksterijer i bazeni",
      items: [
        { label: "Sve za eksterijer", action: { type: "filter", facet: "app", value: "Bazeni i terase" } },
        { label: "Spoljne podne pločice", action: { type: "category", value: "pool" } },
        { label: "Spoljne zidne pločice", action: { type: "filter", facet: "look", value: "Prirodni kamen" } },
        { label: "Pločice za bazene", action: { type: "category", value: "pool" } }
      ]
    },
    slabs: {
      title: "Velike ploče",
      items: [
        { label: "Sinterovani kamen", action: { type: "category", value: "slabs" } },
        { label: "Ploče prirodnog kamena", action: { type: "filter", facet: "material", value: "Travertin" } },
        { label: "Teraco veliki formati", action: { type: "filter", facet: "material", value: "Teraco" } }
      ]
    },
    collections: {
      title: "Kolekcije",
      items: [
        { label: "Sve kolekcije A–Ž", action: { type: "category", value: "collections" } },
        { label: "Noviteti", action: { type: "sort", value: "newest" } },
        { label: "Najprodavanije", action: { type: "sort", value: "bestselling" } },
        { label: "Italijanska keramika i kamen", action: { type: "category", value: "all" } },
        { label: "Akcijske kolekcije (-40%)", action: { type: "category", value: "sale" } }
      ]
    },
    mobile: {
      title: "",
      isMobileRoot: true,
      sections: [
        {
          heading: "Katalog",
          items: [
            { label: "Pločice", openMenu: "tiles" },
            { label: "Prirodni kamen", openMenu: "stone" },
            { label: "Eksterijer i bazeni", openMenu: "outdoor" },
            { label: "Velike ploče", openMenu: "slabs" },
            { label: "Kolekcije", openMenu: "collections" },
            { label: "Akcija", badge: "-40%", isSale: true, action: { type: "category", value: "sale" } }
          ]
        },
        {
          heading: "Salon i saradnja",
          items: [
            { label: "O nama", action: { type: "scroll", value: "o-nama" } },
            { label: "Arhitekte i partneri", action: { type: "scroll", value: "trade-program" } },
            { label: "Održivost", action: { type: "scroll", value: "odrzivost" } },
            { label: "Posetite salon", action: { type: "booking", value: "showroom" } }
          ]
        }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     4. Application State
     ------------------------------------------------------------------------ */
  const state = {
    category: "sale",
    sort: "relevant",
    search: "",
    filters: {
      app: new Set(),
      color: new Set(),
      material: new Set(),
      look: new Set()
    },
    selectedSwatches: {}, // productId -> swatchIndex
    wishlist: new Set(),
    cart: [], // { key, productId, name, swatchName, img, filter, isSample, sqm, unitPrice, total }
    activeDrawerKey: null,
    drawerHistory: [],
    activeModalProductId: null
  };

  PRODUCTS.forEach((p) => {
    state.selectedSwatches[p.id] = 0;
  });

  /* ------------------------------------------------------------------------
     5. DOM References
     ------------------------------------------------------------------------ */
  const els = {
    siteHeader: document.getElementById("siteHeader"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    breadcrumbCurrent: document.getElementById("breadcrumbCurrent"),
    categoryHeroImg: document.getElementById("categoryHeroImg"),
    categoryTitle: document.getElementById("categoryTitle"),
    categoryDesc: document.getElementById("categoryDesc"),
    productGrid: document.getElementById("productGrid"),
    productCount: document.getElementById("productCount"),
    emptyState: document.getElementById("emptyState"),
    activeFiltersBar: document.getElementById("activeFiltersBar"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    sortSelect: document.getElementById("sortSelect"),
    searchForm: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),

    filterApplication: document.getElementById("filterApplication"),
    filterColor: document.getElementById("filterColor"),
    filterMaterial: document.getElementById("filterMaterial"),
    filterLook: document.getElementById("filterLook"),
    filterSidebar: document.getElementById("filterSidebar"),
    mobileFilterBtn: document.getElementById("mobileFilterBtn"),
    mobileFilterClose: document.getElementById("mobileFilterClose"),

    drawerBackdrop: document.getElementById("drawerBackdrop"),
    categoryDrawer: document.getElementById("categoryDrawer"),
    drawerBrand: document.getElementById("drawerBrand"),
    drawerBody: document.getElementById("drawerBody"),
    drawerBackBtn: document.getElementById("drawerBackBtn"),
    drawerCloseBtn: document.getElementById("drawerCloseBtn"),
    drawerMobileShortcuts: document.getElementById("drawerMobileShortcuts"),
    drawerWishlistShortcut: document.getElementById("drawerWishlistShortcut"),
    drawerCartShortcut: document.getElementById("drawerCartShortcut"),
    drawerWishlistCount: document.getElementById("drawerWishlistCount"),
    drawerCartCount: document.getElementById("drawerCartCount"),

    cartDrawer: document.getElementById("cartDrawer"),
    sidePanelTitle: document.getElementById("sidePanelTitle"),
    sidePanelBody: document.getElementById("sidePanelBody"),
    sidePanelFooter: document.getElementById("sidePanelFooter"),
    sidePanelCloseBtn: document.getElementById("sidePanelCloseBtn"),
    openCartBtn: document.getElementById("openCartBtn"),
    openWishlistBtn: document.getElementById("openWishlistBtn"),
    cartCount: document.getElementById("cartCount"),
    wishlistCount: document.getElementById("wishlistCount"),

    productModal: document.getElementById("productModal"),
    pmImage: document.getElementById("pmImage"),
    pmSaleTag: document.getElementById("pmSaleTag"),
    pmMeta: document.getElementById("pmMeta"),
    pmTitle: document.getElementById("pmTitle"),
    pmPrice: document.getElementById("pmPrice"),
    pmOldPrice: document.getElementById("pmOldPrice"),
    pmDesc: document.getElementById("pmDesc"),
    pmSwatchName: document.getElementById("pmSwatchName"),
    pmSwatches: document.getElementById("pmSwatches"),
    pmSpecs: document.getElementById("pmSpecs"),
    pmAreaInput: document.getElementById("pmAreaInput"),
    pmWasteCheck: document.getElementById("pmWasteCheck"),
    pmTotalSqm: document.getElementById("pmTotalSqm"),
    pmTotalPrice: document.getElementById("pmTotalPrice"),
    pmAddCartBtn: document.getElementById("pmAddCartBtn"),
    pmOrderSampleBtn: document.getElementById("pmOrderSampleBtn"),

    bookingModal: document.getElementById("bookingModal"),
    bookingKicker: document.getElementById("bookingKicker"),
    bookingTitle: document.getElementById("bookingTitle"),
    bookingDesc: document.getElementById("bookingDesc"),
    bookingForm: document.getElementById("bookingForm"),
    bookingStatus: document.getElementById("bookingStatus"),

    newsletterForm: document.getElementById("newsletterForm"),
    newsletterStatus: document.getElementById("newsletterStatus"),
    toast: document.getElementById("toast")
  };

  /* ------------------------------------------------------------------------
     6. Formatting & Toast Helpers
     ------------------------------------------------------------------------ */
  function formatPrice(val) {
    return `${Number(val).toFixed(2).replace(".", ",")} €`;
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2800);
  }

  function syncScrollLock() {
    const locked =
      els.categoryDrawer.classList.contains("is-open") ||
      els.cartDrawer.classList.contains("is-open") ||
      els.filterSidebar.classList.contains("is-open") ||
      els.productModal.classList.contains("is-open") ||
      els.bookingModal.classList.contains("is-open");
    document.body.classList.toggle("no-scroll", locked);
  }

  function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const headerHeight = els.siteHeader ? els.siteHeader.getBoundingClientRect().height : 116;
    const extraOffset = sectionId === "o-nama" ? 0 : 20;
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - extraOffset);
    window.scrollTo({ top, behavior: "smooth" });
  }

  function closeAllOverlays() {
    els.categoryDrawer.classList.remove("is-open");
    els.categoryDrawer.setAttribute("aria-hidden", "true");
    els.cartDrawer.classList.remove("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "true");
    els.filterSidebar.classList.remove("is-open");
    els.drawerBackdrop.classList.remove("is-open");
    els.drawerBackdrop.setAttribute("aria-hidden", "true");
    if (els.mobileMenuBtn) {
      els.mobileMenuBtn.classList.remove("is-open");
      els.mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
    document.querySelectorAll(".nav-link.has-drawer").forEach((b) => b.classList.remove("is-active"));
    state.activeDrawerKey = null;
    syncScrollLock();
  }

  /* ------------------------------------------------------------------------
     7. Filter Facets Rendering
     ------------------------------------------------------------------------ */
  const APPLICATION_OPTIONS = [
    "Zid kupatila",
    "Pod kupatila",
    "Kuhinjski zid",
    "Komercijalni pod",
    "Pod kuhinje",
    "Zidne pločice",
    "Podne pločice",
    "Bazeni i terase",
    "Tuš kabina"
  ];
  const COLOR_OPTIONS = ["Terakota", "Siva", "Bež", "Zelena", "Plava", "Crna"];
  const MATERIAL_OPTIONS = ["Porcelan", "Keramika", "Prirodni kamen", "Travertin", "Teraco", "Stakleni mozaik"];
  const LOOK_OPTIONS = ["Mat minimal", "Prirodni kamen", "Zellige ručni rad", "Teraco", "Bazalt", "Bazenski mozaik"];

  function getCategoryBaseProducts() {
    if (state.category === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.categories.includes(state.category));
  }

  function countMatches(facet, value) {
    const base = getCategoryBaseProducts();
    return base.filter((p) => {
      if (facet === "app") return p.applications.includes(value);
      if (facet === "color") return p.swatches.some((s) => s.colorGroup === value);
      if (facet === "material") return p.material === value;
      if (facet === "look") return p.look === value;
      return false;
    }).length;
  }

  function renderFilterGroup(container, facet, options, visibleLimit = 99) {
    if (!container) return;
    const isExpanded = container.classList.contains("show-all");
    const html = options
      .map((opt, idx) => {
        const count = countMatches(facet, opt);
        const checked = state.filters[facet].has(opt) ? "checked" : "";
        const extraClass = idx >= visibleLimit ? "is-extra" : "";
        return `
          <label class="filter-option ${extraClass}">
            <input type="checkbox" data-facet="${facet}" value="${opt}" ${checked} />
            <span>${opt} <span class="filter-option-count">(${count})</span></span>
          </label>
        `;
      })
      .join("");

    const moreBtn =
      options.length > visibleLimit
        ? `<button class="show-more-link" type="button" data-toggle-more="${facet}">${isExpanded ? "− Prikaži manje" : "+ Prikaži više"}</button>`
        : "";

    container.innerHTML = html + moreBtn;
  }

  function renderAllFilters() {
    renderFilterGroup(els.filterApplication, "app", APPLICATION_OPTIONS, 6);
    renderFilterGroup(els.filterColor, "color", COLOR_OPTIONS);
    renderFilterGroup(els.filterMaterial, "material", MATERIAL_OPTIONS);
    renderFilterGroup(els.filterLook, "look", LOOK_OPTIONS);
    renderActiveChips();
  }

  function renderActiveChips() {
    const chips = [];
    const facetLabels = { app: "Namena", color: "Boja", material: "Materijal", look: "Izgled" };
    Object.entries(state.filters).forEach(([facet, set]) => {
      set.forEach((val) => {
        chips.push({ facet, val, label: `${facetLabels[facet]}: ${val}` });
      });
    });
    if (state.search.trim()) {
      chips.push({ facet: "search", val: state.search, label: `Pretraga: "${state.search.trim()}"` });
    }

    if (els.clearFiltersBtn) {
      els.clearFiltersBtn.hidden = chips.length === 0;
    }

    if (!els.activeFiltersBar) return;
    els.activeFiltersBar.innerHTML = chips
      .map(
        (c) => `
          <span class="active-chip">
            ${c.label}
            <button type="button" data-remove-chip="${c.facet}" data-chip-val="${c.val}" aria-label="Ukloni filter">&times;</button>
          </span>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     8. Filtered Product Grid & Live Swatches
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    let list = getCategoryBaseProducts();

    if (state.filters.app.size > 0) {
      list = list.filter((p) => [...state.filters.app].some((v) => p.applications.includes(v)));
    }
    if (state.filters.color.size > 0) {
      list = list.filter((p) =>
        [...state.filters.color].some((v) => p.swatches.some((s) => s.colorGroup === v))
      );
    }
    if (state.filters.material.size > 0) {
      list = list.filter((p) => state.filters.material.has(p.material));
    }
    if (state.filters.look.size > 0) {
      list = list.filter((p) => state.filters.look.has(p.look));
    }
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.look.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.swatches.some((s) => s.name.toLowerCase().includes(q) || s.colorGroup.toLowerCase().includes(q)) ||
          p.applications.some((a) => a.toLowerCase().includes(q))
      );
    }

    const sorted = [...list];
    if (state.sort === "bestselling") {
      sorted.sort((a, b) => a.bestseller - b.bestseller);
    } else if (state.sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (state.sort === "newest") {
      sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.bestseller - b.bestseller);
    }
    return sorted;
  }

  function renderCategoryHeader() {
    const view = CATEGORY_VIEWS[state.category] || CATEGORY_VIEWS.all;
    if (els.breadcrumbCurrent) els.breadcrumbCurrent.textContent = view.breadcrumb;
    if (els.categoryHeroImg) {
      els.categoryHeroImg.src = view.heroImg;
      els.categoryHeroImg.alt = `Cerlamic — ${view.title}`;
    }
    if (els.categoryTitle) els.categoryTitle.textContent = view.title;
    if (els.categoryDesc) els.categoryDesc.textContent = view.desc;

    document.querySelectorAll(".quick-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.getAttribute("data-view-category") === state.category);
    });
  }

  function renderProducts() {
    const items = getFilteredProducts();
    if (els.productCount) {
      els.productCount.textContent = `${items.length} ${items.length === 1 ? "PROIZVOD" : "PROIZVODA"}`;
    }

    if (items.length === 0) {
      els.productGrid.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.productGrid.innerHTML = items
      .map((p) => {
        const swIdx = state.selectedSwatches[p.id] || 0;
        const activeSw = p.swatches[swIdx] || p.swatches[0];
        const isSaved = state.wishlist.has(p.id);
        const swatchesHtml = p.swatches
          .map(
            (sw, idx) => `
              <button
                type="button"
                class="swatch-btn ${idx === swIdx ? "is-selected" : ""}"
                style="background-color: ${sw.hex};"
                title="${sw.name}"
                aria-label="Izaberi nijansu ${sw.name}"
                data-swatch-product="${p.id}"
                data-swatch-index="${idx}"
              ></button>
            `
          )
          .join("");

        return `
          <article class="product-card" data-product-id="${p.id}">
            <div class="product-media" data-open-product="${p.id}">
              <img
                src="${activeSw.img}"
                alt="${p.name} — ${activeSw.name}"
                style="filter: ${activeSw.filter || "none"};"
                loading="lazy"
              />
              <button
                type="button"
                class="wishlist-btn ${isSaved ? "is-saved" : ""}"
                data-toggle-wishlist="${p.id}"
                aria-label="${isSaved ? "Ukloni iz liste želja" : "Sačuvaj u listu želja"}"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path d="M12 20.25C12 20.25 4 15.2 4 9.5C4 6.7 6.2 4.5 8.9 4.5C10.5 4.5 11.4 5.3 12 6.2C12.6 5.3 13.5 4.5 15.1 4.5C17.8 4.5 20 6.7 20 9.5C20 15.2 12 20.25 12 20.25Z" />
                </svg>
              </button>
              ${p.sale ? `<span class="sale-badge">AKCIJA</span>` : ""}
              <div class="product-quick-bar">
                <span class="product-quick-btn">BRZI PREGLED I KALKULATOR</span>
              </div>
            </div>

            <h3 class="product-title" data-open-product="${p.id}">${p.name}</h3>
            <div class="product-price-line">
              <span class="product-price ${p.sale ? "is-sale" : ""}">${formatPrice(p.price)}</span>
              ${p.oldPrice ? `<span class="product-old-price">${formatPrice(p.oldPrice)}</span>` : ""}
              <span class="product-unit">/ m&sup2;</span>
            </div>

            <div class="swatch-row">
              ${swatchesHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function updateCatalog() {
    renderCategoryHeader();
    renderAllFilters();
    renderProducts();
  }

  function setCategory(cat, resetFilters = true, scrollTop = false) {
    state.category = CATEGORY_VIEWS[cat] ? cat : "all";
    if (resetFilters) {
      Object.values(state.filters).forEach((s) => s.clear());
      state.search = "";
      if (els.searchInput) els.searchInput.value = "";
    }
    updateCatalog();
    if (scrollTop) {
      scrollToSection("catalogSection");
    }
  }

  /* ------------------------------------------------------------------------
     9. Left Mega Drawer & Tailored Mobile Hamburger Menu Logic
     ------------------------------------------------------------------------ */
  function renderDrawerView(view, showBack) {
    const isMobileRoot = Boolean(view.isMobileRoot && !showBack);
    els.drawerBackBtn.hidden = !showBack;
    if (els.drawerBrand) els.drawerBrand.hidden = !isMobileRoot;
    if (els.drawerMobileShortcuts) els.drawerMobileShortcuts.hidden = state.activeDrawerKey !== "mobile";

    const flatItems = [];
    let bodyHtml = "";

    if (view.sections) {
      bodyHtml = view.sections
        .map((sec) => {
          const rows = sec.items
            .map((item) => {
              const idx = flatItems.push(item) - 1;
              const hasArrow = Boolean(item.submenu || item.openMenu);
              const saleClass = item.isSale ? "is-sale" : "";
              const rightPart = item.badge
                ? `<span class="drawer-item-pill">${item.badge}</span>`
                : hasArrow
                ? `<span class="drawer-arrow">&rsaquo;</span>`
                : "";
              return `
                <li>
                  <button class="drawer-item-btn ${saleClass}" type="button" data-drawer-idx="${idx}">
                    <span>${item.label}</span>
                    ${rightPart}
                  </button>
                </li>
              `;
            })
            .join("");
          return `<p class="drawer-section-label">${sec.heading}</p><ul class="drawer-list">${rows}</ul>`;
        })
        .join("");
    } else {
      const items = view.items || [];
      const rows = items
        .map((item) => {
          const idx = flatItems.push(item) - 1;
          const hasArrow = Boolean(item.submenu || item.openMenu);
          return `
            <li>
              <button class="drawer-item-btn" type="button" data-drawer-idx="${idx}">
                <span>${item.label}</span>
                ${hasArrow ? `<span class="drawer-arrow">&rsaquo;</span>` : ""}
              </button>
            </li>
          `;
        })
        .join("");
      bodyHtml = `${view.title ? `<h2 class="drawer-title">${view.title}</h2>` : ""}<ul class="drawer-list">${rows}</ul>`;
    }

    els.drawerBody.innerHTML = bodyHtml;

    els.drawerBody.querySelectorAll("[data-drawer-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-drawer-idx"));
        const item = flatItems[idx];
        if (!item) return;

        if (item.openMenu && DRAWER_MENUS[item.openMenu]) {
          state.drawerHistory.push(view);
          renderDrawerView(DRAWER_MENUS[item.openMenu], true);
          return;
        }
        if (item.submenu) {
          state.drawerHistory.push(view);
          renderDrawerView({ title: item.label, items: item.submenu }, true);
          return;
        }
        if (item.action) {
          executeDrawerAction(item.action);
        }
      });
    });
  }

  function executeDrawerAction(action) {
    closeAllOverlays();
    if (action.type === "category") {
      setCategory(action.value, true, true);
    } else if (action.type === "sort") {
      state.sort = action.value;
      if (els.sortSelect) els.sortSelect.value = action.value;
      setCategory("all", true, true);
    } else if (action.type === "filter") {
      state.category = "all";
      Object.values(state.filters).forEach((s) => s.clear());
      state.filters[action.facet]?.add(action.value);
      updateCatalog();
      scrollToSection("catalogSection");
    } else if (action.type === "scroll") {
      setTimeout(() => scrollToSection(action.value), 60);
    } else if (action.type === "booking") {
      openBookingModal(action.value);
    }
  }

  function openCategoryDrawer(key) {
    const menu = DRAWER_MENUS[key];
    if (!menu) return;

    if (state.activeDrawerKey === key && els.categoryDrawer.classList.contains("is-open")) {
      closeAllOverlays();
      return;
    }

    closeAllOverlays();
    state.activeDrawerKey = key;
    state.drawerHistory = [];
    renderDrawerView(menu, false);

    if (key === "mobile" && els.mobileMenuBtn) {
      els.mobileMenuBtn.classList.add("is-open");
      els.mobileMenuBtn.setAttribute("aria-expanded", "true");
    }

    document.querySelectorAll(".nav-link.has-drawer").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-drawer") === key);
    });

    els.drawerBackdrop.classList.add("is-open");
    els.drawerBackdrop.setAttribute("aria-hidden", "false");
    els.categoryDrawer.classList.add("is-open");
    els.categoryDrawer.setAttribute("aria-hidden", "false");
    syncScrollLock();
  }

  els.drawerBackBtn?.addEventListener("click", () => {
    const prev = state.drawerHistory.pop();
    if (prev) {
      renderDrawerView(prev, state.drawerHistory.length > 0);
    }
  });

  /* ------------------------------------------------------------------------
     10. Product Quick-View & Area Calculator Modal
     ------------------------------------------------------------------------ */
  function updateModalCalculation() {
    const p = PRODUCTS.find((item) => item.id === state.activeModalProductId);
    if (!p) return;
    const rawSqm = Math.max(1, Number(els.pmAreaInput.value) || 1);
    const totalSqm = els.pmWasteCheck.checked ? rawSqm * 1.1 : rawSqm;
    const totalPrice = totalSqm * p.price;
    els.pmTotalSqm.textContent = `${totalSqm.toFixed(1)} m²`;
    els.pmTotalPrice.textContent = formatPrice(totalPrice);
  }

  function openProductModal(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    state.activeModalProductId = productId;

    const swIdx = state.selectedSwatches[p.id] || 0;
    const sw = p.swatches[swIdx] || p.swatches[0];

    els.pmImage.src = sw.img;
    els.pmImage.alt = `${p.name} — ${sw.name}`;
    els.pmImage.style.filter = sw.filter || "none";
    els.pmSaleTag.hidden = !p.sale;
    els.pmMeta.textContent = `${p.material} · ${p.origin}`;
    els.pmTitle.textContent = p.name;
    els.pmPrice.textContent = formatPrice(p.price);
    els.pmOldPrice.hidden = !p.oldPrice;
    if (p.oldPrice) els.pmOldPrice.textContent = formatPrice(p.oldPrice);
    els.pmDesc.textContent = p.desc;
    els.pmSwatchName.textContent = sw.name;

    els.pmSwatches.innerHTML = p.swatches
      .map(
        (s, idx) => `
          <button
            type="button"
            class="swatch-btn ${idx === swIdx ? "is-selected" : ""}"
            style="background-color: ${s.hex};"
            title="${s.name}"
            data-modal-swatch="${idx}"
          ></button>
        `
      )
      .join("");

    els.pmSpecs.innerHTML = `
      <div class="pm-spec-item"><span>Format</span><strong>${p.dimensions}</strong></div>
      <div class="pm-spec-item"><span>Završna obrada</span><strong>${p.finish}</strong></div>
      <div class="pm-spec-item"><span>Materijal</span><strong>${p.material}</strong></div>
      <div class="pm-spec-item"><span>Poreklo</span><strong>${p.origin}</strong></div>
    `;

    els.pmAreaInput.value = "12";
    els.pmWasteCheck.checked = true;
    updateModalCalculation();

    els.productModal.classList.add("is-open");
    els.productModal.setAttribute("aria-hidden", "false");
    syncScrollLock();
  }

  function closeModals() {
    els.productModal.classList.remove("is-open");
    els.productModal.setAttribute("aria-hidden", "true");
    els.bookingModal.classList.remove("is-open");
    els.bookingModal.setAttribute("aria-hidden", "true");
    syncScrollLock();
  }

  els.pmSwatches?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-modal-swatch]");
    if (!btn || !state.activeModalProductId) return;
    const idx = Number(btn.getAttribute("data-modal-swatch"));
    state.selectedSwatches[state.activeModalProductId] = idx;
    openProductModal(state.activeModalProductId);
    renderProducts();
  });

  els.pmAreaInput?.addEventListener("input", updateModalCalculation);
  els.pmWasteCheck?.addEventListener("change", updateModalCalculation);

  /* ------------------------------------------------------------------------
     11. Cart & Wishlist Management
     ------------------------------------------------------------------------ */
  function syncHeaderBadges() {
    const wishLen = state.wishlist.size;
    els.wishlistCount.textContent = String(wishLen);
    els.wishlistCount.hidden = wishLen === 0;
    if (els.drawerWishlistCount) els.drawerWishlistCount.textContent = String(wishLen);

    const cartLen = state.cart.length;
    els.cartCount.textContent = String(cartLen);
    els.cartCount.hidden = cartLen === 0;
    if (els.drawerCartCount) els.drawerCartCount.textContent = String(cartLen);
  }

  function addToCart(productId, isSample = false) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    const sw = p.swatches[state.selectedSwatches[p.id] || 0] || p.swatches[0];
    const rawSqm = Math.max(1, Number(els.pmAreaInput?.value) || 12);
    const totalSqm = isSample ? 0 : els.pmWasteCheck?.checked ? Number((rawSqm * 1.1).toFixed(1)) : rawSqm;
    const total = isSample ? 0 : totalSqm * p.price;

    state.cart.push({
      key: `${p.id}-${sw.name}-${isSample ? "sample" : "sqm"}-${Date.now()}`,
      productId: p.id,
      name: p.name,
      swatchName: sw.name,
      img: sw.img,
      filter: sw.filter || "none",
      isSample,
      sqm: totalSqm,
      unitPrice: p.price,
      total
    });

    syncHeaderBadges();
    closeModals();
    showToast(isSample ? `Besplatan uzorak dodat u korpu: ${p.name}` : `Dodato u korpu: ${p.name} (${totalSqm} m²)`);
  }

  function openSidePanel(mode) {
    closeAllOverlays();
    els.drawerBackdrop.classList.add("is-open");
    els.drawerBackdrop.setAttribute("aria-hidden", "false");
    els.cartDrawer.classList.add("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "false");

    if (mode === "wishlist") {
      els.sidePanelTitle.textContent = `LISTA ŽELJA (${state.wishlist.size})`;
      const saved = PRODUCTS.filter((p) => state.wishlist.has(p.id));
      if (saved.length === 0) {
        els.sidePanelBody.innerHTML = `<p class="panel-empty">Još uvek niste sačuvali nijednu pločicu. Kliknite na ikonicu srca na bilo kojoj kartici.</p>`;
        els.sidePanelFooter.innerHTML = "";
      } else {
        els.sidePanelBody.innerHTML = saved
          .map((p) => {
            const sw = p.swatches[state.selectedSwatches[p.id] || 0] || p.swatches[0];
            return `
              <div class="cart-item">
                <img class="cart-item-img" src="${sw.img}" style="filter:${sw.filter || "none"}" alt="${p.name}" />
                <div>
                  <div class="cart-item-title">${p.name}</div>
                  <div class="cart-item-meta">${sw.name} &middot; ${formatPrice(p.price)} / m&sup2;</div>
                  <div class="cart-item-bottom">
                    <button class="cart-remove-btn" type="button" data-wishlist-open="${p.id}">Pogledaj i izračunaj</button>
                    <button class="cart-remove-btn" type="button" data-wishlist-remove="${p.id}">Ukloni</button>
                  </div>
                </div>
              </div>
            `;
          })
          .join("");
        els.sidePanelFooter.innerHTML = `<button class="btn-outline btn-full" type="button" data-open-booking="consultation">ZATRAŽITE PONUDU ZA SAČUVANO</button>`;
      }
    } else {
      els.sidePanelTitle.textContent = `KORPA (${state.cart.length})`;
      if (state.cart.length === 0) {
        els.sidePanelBody.innerHTML = `<p class="panel-empty">Vaša korpa je trenutno prazna. Izaberite pločice ili poručite besplatan uzorak.</p>`;
        els.sidePanelFooter.innerHTML = "";
      } else {
        const subtotal = state.cart.reduce((sum, item) => sum + item.total, 0);
        els.sidePanelBody.innerHTML = state.cart
          .map(
            (item) => `
              <div class="cart-item">
                <img class="cart-item-img" src="${item.img}" style="filter:${item.filter}" alt="${item.name}" />
                <div>
                  <div class="cart-item-title">${item.name}</div>
                  <div class="cart-item-meta">${item.swatchName} &middot; ${item.isSample ? "Besplatan uzorak" : `${item.sqm} m²`}</div>
                  <div class="cart-item-bottom">
                    <span class="cart-item-price">${item.isSample ? "Besplatno" : formatPrice(item.total)}</span>
                    <button class="cart-remove-btn" type="button" data-cart-remove="${item.key}">Ukloni</button>
                  </div>
                </div>
              </div>
            `
          )
          .join("");

        els.sidePanelFooter.innerHTML = `
          <div class="cart-subtotal-row">
            <span>Procenjena vrednost:</span>
            <strong>${formatPrice(subtotal)}</strong>
          </div>
          <button class="btn-solid btn-full" type="button" id="checkoutRequestBtn">POŠALJI UPIT ZA PORUDŽBINU</button>
        `;

        document.getElementById("checkoutRequestBtn")?.addEventListener("click", () => {
          closeAllOverlays();
          openBookingModal("order");
        });
      }
    }
    syncScrollLock();
  }

  els.sidePanelBody?.addEventListener("click", (e) => {
    const rmCart = e.target.closest("[data-cart-remove]");
    if (rmCart) {
      const key = rmCart.getAttribute("data-cart-remove");
      state.cart = state.cart.filter((i) => i.key !== key);
      syncHeaderBadges();
      openSidePanel("cart");
      return;
    }
    const rmWish = e.target.closest("[data-wishlist-remove]");
    if (rmWish) {
      state.wishlist.delete(rmWish.getAttribute("data-wishlist-remove"));
      syncHeaderBadges();
      renderProducts();
      openSidePanel("wishlist");
      return;
    }
    const openProd = e.target.closest("[data-wishlist-open]");
    if (openProd) {
      closeAllOverlays();
      openProductModal(openProd.getAttribute("data-wishlist-open"));
    }
  });

  /* ------------------------------------------------------------------------
     12. Showroom / Consultation / Trade Program Booking Modal
     ------------------------------------------------------------------------ */
  const BOOKING_COPY = {
    showroom: {
      kicker: "CERLAMIC SALON",
      title: "ZAKAŽITE POSETU SALONU",
      desc: "Rezervišite privatan termin u našem izložbenom salonu i pregledajte evropske kolekcije pločica i velikih formata uživo."
    },
    consultation: {
      kicker: "DIZAJN KONSULTACIJA",
      title: "BESPLATNA DIZAJN KONSULTACIJA",
      desc: "Naš tim dizajnera pomaže vam u odabiru formata, tekstura, kombinacija boja i tehničkih rešenja za vaš prostor."
    },
    trade: {
      kicker: "PRO PROGRAM",
      title: "PROGRAM ZA ARHITEKTE I PARTNERE",
      desc: "Ostvarite pristup partnerskim cenama, besplatnim uzorcima, 3D teksturama i prioritetnoj isporuci za vaše projekte."
    },
    order: {
      kicker: "UPIT ZA PORUDŽBINU",
      title: "POTVRDA PORUDŽBINE I UZORAKA",
      desc: "Ostavite kontakt podatke i naš tim će vam u roku od nekoliko sati potvrditi dostupnost lagera i termin isporuke."
    }
  };

  function openBookingModal(type = "showroom") {
    const info = BOOKING_COPY[type] || BOOKING_COPY.showroom;
    els.bookingKicker.textContent = info.kicker;
    els.bookingTitle.textContent = info.title;
    els.bookingDesc.textContent = info.desc;
    els.bookingStatus.textContent = "";
    els.bookingModal.classList.add("is-open");
    els.bookingModal.setAttribute("aria-hidden", "false");
    syncScrollLock();
  }

  /* ------------------------------------------------------------------------
     13. Global Event Listeners
     ------------------------------------------------------------------------ */
  // Top nav drawers
  document.querySelectorAll("[data-drawer]").forEach((btn) => {
    btn.addEventListener("click", () => openCategoryDrawer(btn.getAttribute("data-drawer")));
  });

  els.mobileMenuBtn?.addEventListener("click", () => openCategoryDrawer("mobile"));
  els.drawerWishlistShortcut?.addEventListener("click", () => openSidePanel("wishlist"));
  els.drawerCartShortcut?.addEventListener("click", () => openSidePanel("cart"));
  els.drawerCloseBtn?.addEventListener("click", closeAllOverlays);
  els.sidePanelCloseBtn?.addEventListener("click", closeAllOverlays);
  els.drawerBackdrop?.addEventListener("click", closeAllOverlays);

  // Smooth offset scrolling for header & footer section anchor links (e.g. Arhitekte i partneri)
  document.addEventListener("click", (e) => {
    const scrollLink = e.target.closest("[data-scroll-target], a[href='#o-nama'], a[href='#trade-program'], a[href='#odrzivost']");
    if (scrollLink) {
      e.preventDefault();
      const targetId =
        scrollLink.getAttribute("data-scroll-target") ||
        (scrollLink.getAttribute("href") || "").replace(/^#/, "");
      closeAllOverlays();
      if (targetId) scrollToSection(targetId);
      return;
    }

    const catBtn = e.target.closest("[data-view-category]");
    if (catBtn) {
      e.preventDefault();
      closeAllOverlays();
      setCategory(catBtn.getAttribute("data-view-category"), true, true);
      return;
    }

    const quickFilterBtn = e.target.closest("[data-quick-filter]");
    if (quickFilterBtn) {
      const [facet, value] = quickFilterBtn.getAttribute("data-quick-filter").split(":");
      state.category = "all";
      Object.values(state.filters).forEach((s) => s.clear());
      state.filters[facet]?.add(value);
      updateCatalog();
      scrollToSection("catalogSection");
      return;
    }

    const bookingBtn = e.target.closest("[data-open-booking]");
    if (bookingBtn) {
      closeAllOverlays();
      openBookingModal(bookingBtn.getAttribute("data-open-booking"));
      return;
    }

    const swBtn = e.target.closest("[data-swatch-product]");
    if (swBtn) {
      e.stopPropagation();
      const prodId = swBtn.getAttribute("data-swatch-product");
      const swIdx = Number(swBtn.getAttribute("data-swatch-index"));
      state.selectedSwatches[prodId] = swIdx;
      renderProducts();
      return;
    }

    const wishBtn = e.target.closest("[data-toggle-wishlist]");
    if (wishBtn) {
      e.stopPropagation();
      const prodId = wishBtn.getAttribute("data-toggle-wishlist");
      if (state.wishlist.has(prodId)) {
        state.wishlist.delete(prodId);
        showToast("Uklonjeno iz liste želja.");
      } else {
        state.wishlist.add(prodId);
        showToast("Sačuvano u listu želja.");
      }
      syncHeaderBadges();
      renderProducts();
      return;
    }

    const openProd = e.target.closest("[data-open-product]");
    if (openProd) {
      openProductModal(openProd.getAttribute("data-open-product"));
      return;
    }

    const removeChip = e.target.closest("[data-remove-chip]");
    if (removeChip) {
      const facet = removeChip.getAttribute("data-remove-chip");
      const val = removeChip.getAttribute("data-chip-val");
      if (facet === "search") {
        state.search = "";
        if (els.searchInput) els.searchInput.value = "";
      } else {
        state.filters[facet]?.delete(val);
      }
      updateCatalog();
      return;
    }

    const moreToggle = e.target.closest("[data-toggle-more]");
    if (moreToggle) {
      els.filterApplication.classList.toggle("show-all");
      renderAllFilters();
    }
  });

  // Sidebar filter checkboxes
  els.filterSidebar?.addEventListener("change", (e) => {
    const input = e.target.closest('input[type="checkbox"][data-facet]');
    if (!input) return;
    const facet = input.getAttribute("data-facet");
    if (input.checked) {
      state.filters[facet]?.add(input.value);
    } else {
      state.filters[facet]?.delete(input.value);
    }
    renderActiveChips();
    renderProducts();
  });

  // Accordion toggles in filter sidebar
  document.querySelectorAll(".filter-group-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const group = toggle.closest(".filter-group");
      const open = group.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  });

  // Clear all filters
  function resetAllFilters() {
    Object.values(state.filters).forEach((s) => s.clear());
    state.search = "";
    if (els.searchInput) els.searchInput.value = "";
    state.category = "all";
    updateCatalog();
  }

  els.clearFiltersBtn?.addEventListener("click", () => {
    Object.values(state.filters).forEach((s) => s.clear());
    state.search = "";
    if (els.searchInput) els.searchInput.value = "";
    updateCatalog();
  });
  document.getElementById("emptyResetBtn")?.addEventListener("click", resetAllFilters);

  // Mobile filter drawer
  els.mobileFilterBtn?.addEventListener("click", () => {
    els.filterSidebar.classList.add("is-open");
    els.drawerBackdrop.classList.add("is-open");
    syncScrollLock();
  });
  els.mobileFilterClose?.addEventListener("click", closeAllOverlays);

  // Search & Sort
  els.sortSelect?.addEventListener("change", () => {
    state.sort = els.sortSelect.value;
    renderProducts();
  });

  els.searchForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    state.search = els.searchInput.value.trim();
    if (state.search) state.category = "all";
    updateCatalog();
    scrollToSection("catalogSection");
  });

  els.searchInput?.addEventListener("input", () => {
    state.search = els.searchInput.value;
    renderActiveChips();
    renderProducts();
  });

  // Header icon buttons
  els.openCartBtn?.addEventListener("click", () => openSidePanel("cart"));
  els.openWishlistBtn?.addEventListener("click", () => openSidePanel("wishlist"));
  document.getElementById("openTradeHeaderBtn")?.addEventListener("click", () => openBookingModal("trade"));

  // Product modal buttons
  els.pmAddCartBtn?.addEventListener("click", () => addToCart(state.activeModalProductId, false));
  els.pmOrderSampleBtn?.addEventListener("click", () => addToCart(state.activeModalProductId, true));

  // Modal close
  [els.productModal, els.bookingModal].forEach((modal) => {
    modal?.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-close-modal]")) {
        closeModals();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModals();
      closeAllOverlays();
    }
  });

  // Booking & Newsletter forms
  els.bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bookingName")?.value.trim() || "poštovani";
    els.bookingStatus.textContent = `Hvala, ${name}! Vaš zahtev je primljen — kontaktiraćemo vas u najkraćem roku.`;
    els.bookingForm.reset();
    showToast("Zahtev je uspešno poslat.");
  });

  els.newsletterForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    els.newsletterStatus.textContent = "Hvala na prijavi! Nove kolekcije i inspiracije stižu na vaš email.";
    els.newsletterForm.reset();
  });

  /* ------------------------------------------------------------------------
     14. Initial Render
     ------------------------------------------------------------------------ */
  updateCatalog();
  syncHeaderBadges();
})();
