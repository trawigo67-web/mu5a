// MU5A – Produkte und Spiele (Anzeige im Browser).
// Die verbindlichen Preise stehen im Worker (worker/shop-api.js) – dort wird bezahlt.
window.MU5A = {
  currency: "EUR",
  shipping: { amount: 5.90, freeFrom: null },
  products: [
    {
      id: "filistin-kep",
      img: "img/urun/filistin-kep.webp",
      price: 39.90,
      sizes: ["S/M", "L/XL"],
      name: { de: "Kappe Palästina × Türkei", tr: "Filistin × Türkiye Kep", en: "Cap Palestine × Türkiye" },
      desc: {
        de: "Flexfit 6277, schwarz, bestickt: vorne MU5A mit Flaggen, Seiten Kefiye mit Palästina- und Türkei-Flagge, hinten MU5A.COM.",
        tr: "Flexfit 6277, siyah, nakışlı: önde bayraklı MU5A, yanlarda kefiyeli Filistin ve Türk bayrağı, arkada MU5A.COM.",
        en: "Flexfit 6277, black, embroidered: MU5A with flags on the front, keffiyeh with Palestine and Türkiye flags on the sides, MU5A.COM on the back."
      },
      badge: { de: "NEU", tr: "YENİ", en: "NEW" }
    },
    {
      id: "filistin-bere",
      img: "img/urun/filistin-bere.webp",
      price: 29.90,
      name: { de: "Beanie Palästina × Türkei", tr: "Filistin × Türkiye Bere", en: "Beanie Palestine × Türkiye" },
      desc: {
        de: "Strickmütze mit Umschlag, schwarz, MU5A mit Flaggen gestickt.",
        tr: "Kıvrımlı örgü bere, siyah, bayraklı MU5A nakışı.",
        en: "Cuffed knit beanie, black, embroidered MU5A with flags."
      },
      badge: { de: "NEU", tr: "YENİ", en: "NEW" }
    },
    {
      id: "filistin-hoodie",
      img: "img/urun/filistin-hoodie.webp?v=2",
      price: 59.90,
      sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
      name: { de: "Hoodie Palästina × Türkei", tr: "Filistin × Türkiye Hoodie", en: "Hoodie Palestine × Türkiye" },
      desc: {
        de: "Premium-Hoodie Cotton Heritage M2580, schwarz, MU5A mit Flaggen auf der Brust gestickt.",
        tr: "Premium hoodie Cotton Heritage M2580, siyah, göğüste bayraklı MU5A nakışı.",
        en: "Premium hoodie Cotton Heritage M2580, black, MU5A with flags embroidered on the chest."
      },
      badge: { de: "NEU", tr: "YENİ", en: "NEW" }
    },
    {
      id: "klasik-hoodie",
      img: "img/urun/klasik-hoodie.webp?v=2",
      price: 54.90,
      sizes: ["S", "M", "L", "XL", "2XL", "3XL"],
      name: { de: "Hoodie MU5A Classic", tr: "MU5A Klasik Hoodie", en: "MU5A Classic Hoodie" },
      desc: {
        de: "Premium-Hoodie Cotton Heritage M2580, schwarz, MU5A in Weiß mit gelber 5 auf der Brust gestickt.",
        tr: "Premium hoodie Cotton Heritage M2580, siyah, göğüste beyaz MU5A, sarı 5 nakışı.",
        en: "Premium hoodie Cotton Heritage M2580, black, MU5A in white with a yellow 5 embroidered on the chest."
      },
      badge: { de: "NEU", tr: "YENİ", en: "NEW" }
    },
    {
      id: "eskitme-kep",
      img: "img/urun/eskitme-kep.webp",
      price: 32.90,
      name: { de: "Used-Look Cap MU5A", tr: "Eskitme Kep MU5A", en: "Distressed Cap MU5A" },
      desc: {
        de: "Dad Hat im Used-Look, schwarz, vorne MU5A, hinten MU5A.COM.",
        tr: "Eskitme dad cap, siyah, önde MU5A, arkada MU5A.COM.",
        en: "Distressed dad hat, black, MU5A on the front, MU5A.COM on the back."
      }
    },
    {
      id: "klasik-kep",
      img: "img/urun/klasik-kep.webp",
      price: 29.90,
      name: { de: "Classic Cap MU5A", tr: "Klasik Kep MU5A", en: "Classic Cap MU5A" },
      desc: {
        de: "Dad Cap, schwarz, vorne MU5A, hinten MU5A.COM.",
        tr: "Dad cap, siyah, önde MU5A, arkada MU5A.COM.",
        en: "Dad cap, black, MU5A on the front, MU5A.COM on the back."
      }
    },
    {
      id: "bere-siyah",
      img: "img/urun/bere-siyah.webp",
      price: 24.90,
      name: { de: "Beanie MU5A Schwarz", tr: "Bere MU5A Siyah", en: "Beanie MU5A Black" },
      desc: {
        de: "Strickmütze mit Umschlag, schwarz, MU5A weiß mit gelber 5.",
        tr: "Kıvrımlı örgü bere, siyah, beyaz MU5A, sarı 5.",
        en: "Cuffed knit beanie, black, white MU5A with a yellow 5."
      }
    },
    {
      id: "bere-sari",
      img: "img/urun/bere-sari.webp",
      price: 24.90,
      name: { de: "Beanie MU5A Gelb", tr: "Bere MU5A Sarı", en: "Beanie MU5A Yellow" },
      desc: {
        de: "Strickmütze mit Umschlag, gelb, MU5A schwarz mit weißer 5.",
        tr: "Kıvrımlı örgü bere, sarı, siyah MU5A, beyaz 5.",
        en: "Cuffed knit beanie, yellow, black MU5A with a white 5."
      }
    }
  ],
  games: [
    { file: "musa.html", img: "img/oyun/musa.webp", name: "MUSA Çaycuma" },
    { file: "caycuma-defense.html", img: "img/oyun/caycuma-defense.webp", name: "Çaycuma Defense" },
    { file: "caycuma-run.html", img: "img/oyun/caycuma-run.webp", name: "Çaycuma Run" },
    { file: "1453/", img: "img/oyun/1453.webp", name: "1453 Surları Yık!" },
    { file: "zipzip/", img: "img/oyun/zipzip.webp", name: "Zıpzıp Macerası" },
    { file: "mechablock.html", img: "img/oyun/mechablock.webp", name: "MechaBlock" },
    { file: "disfirlat.html", img: "img/oyun/dis-firlat.webp", name: "Diş Fırlat" },
    { file: "blok.html", img: "img/oyun/neon-blok.webp", name: "Neon Blok" },
    { file: "batak.html", img: "img/oyun/neon-batak.webp", name: "Neon Batak" },
    { file: "tavla.html", img: "img/oyun/tavla.webp", name: "Tavla" }
  ],
  gamesBase: "https://xenosmart.de/spiel/"
};
