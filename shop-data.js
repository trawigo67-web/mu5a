// MU5A – Produkte und Spiele (Anzeige im Browser).
// Die verbindlichen Preise stehen im Worker (worker/shop-api.js) – dort wird bezahlt.
window.MU5A = {
  currency: "EUR",
  shipping: { amount: 5.90, freeFrom: null },
  shippingText: {"de": "Wird nach deiner Bestellung bestickt und aus der EU verschickt: Herstellung meist 2–5 Werktage, Versand nach Deutschland 2–5 Werktage. Versand pauschal 5,90 €. 14 Tage Widerrufsrecht.", "tr": "Siparişinden sonra nakışlanır ve AB'den gönderilir: üretim genelde 2–5 iş günü, Almanya'ya kargo 2–5 iş günü. Kargo sabit 5,90 €. 14 gün cayma hakkı.", "en": "Embroidered after you order and shipped from the EU: production usually 2–5 business days, delivery to Germany 2–5 business days. Flat shipping €5.90. 14-day right of withdrawal."},
  products: [
 {
  "id": "filistin-kep",
  "price": 39.9,
  "sizes": [
   "S/M",
   "L/XL"
  ],
  "img": "img/urun/filistin-kep/1.webp",
  "images": [
   "img/urun/filistin-kep/1.webp",
   "img/urun/filistin-kep/2.webp",
   "img/urun/filistin-kep/3.webp",
   "img/urun/filistin-kep/4.webp",
   "img/urun/filistin-kep/5.webp",
   "img/urun/filistin-kep/6.webp",
   "img/urun/filistin-kep/7.webp",
   "img/urun/filistin-kep/8.webp",
   "img/urun/filistin-kep/9.webp",
   "img/urun/filistin-kep/10.webp"
  ],
  "badge": {
   "de": "NEU",
   "tr": "YENİ",
   "en": "NEW"
  },
  "name": {
   "de": "Kappe Palästina × Türkei",
   "tr": "Filistin × Türkiye Kep",
   "en": "Cap Palestine × Türkiye"
  },
  "desc": {
   "de": "Strukturierte Flexfit-Cap mit geschlossener Rückseite. Vorne MU5A mit Palästina- und Türkei-Flagge in den Buchstaben, die gelbe 5 in der Mitte. Rechts Kefiye-Muster mit Türkei-Flagge, links mit Palästina-Flagge, hinten MU5A.COM im Kefiye-Rahmen.",
   "tr": "Arkası kapalı, yapılı Flexfit kep. Önde harflerin içinde Filistin ve Türk bayrağıyla MU5A, ortada sarı 5. Sağ yanda Türk bayraklı, sol yanda Filistin bayraklı kefiye deseni, arkada kefiye çerçevesinde MU5A.COM.",
   "en": "Structured Flexfit cap with a closed back. MU5A on the front with the Palestinian and Turkish flags inside the letters and the yellow 5 in the middle. Keffiyeh pattern with the Turkish flag on the right, the Palestinian flag on the left, MU5A.COM in a keffiyeh frame on the back."
  },
  "details": {
   "de": [
    "Flexfit 6277, schwarz",
    "63 % Polyester, 34 % Baumwolle, 3 % Elastan",
    "Vorne, beide Seiten und hinten bestickt",
    "Elastisch, ohne Verschluss: S/M und L/XL (Kopfumfang zusammen 55,9–60,6 cm)"
   ],
   "tr": [
    "Flexfit 6277, siyah",
    "%63 polyester, %34 pamuk, %3 elastan",
    "Ön, iki yan ve arka nakışlı",
    "Esnek, tokasız: S/M ve L/XL (kafa çevresi toplam 55,9–60,6 cm)"
   ],
   "en": [
    "Flexfit 6277, black",
    "63% polyester, 34% cotton, 3% elastane",
    "Embroidered front, both sides and back",
    "Stretch fit, no strap: S/M and L/XL (head size 55.9–60.6 cm combined)"
   ]
  },
  "care": {
   "de": "Nur von Hand mit kaltem Wasser reinigen, nicht in den Trockner.",
   "tr": "Sadece soğuk suyla elde yıkayın, kurutma makinesine atmayın.",
   "en": "Hand wash cold only, do not tumble dry."
  }
 },
 {
  "id": "filistin-hoodie",
  "price": 59.9,
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "2XL",
   "3XL"
  ],
  "img": "img/urun/filistin-hoodie/1.webp",
  "images": [
   "img/urun/filistin-hoodie/1.webp",
   "img/urun/filistin-hoodie/2.webp",
   "img/urun/filistin-hoodie/3.webp",
   "img/urun/filistin-hoodie/4.webp",
   "img/urun/filistin-hoodie/5.webp",
   "img/urun/filistin-hoodie/6.webp",
   "img/urun/filistin-hoodie/7.webp",
   "img/urun/filistin-hoodie/8.webp",
   "img/urun/filistin-hoodie/9.webp",
   "img/urun/filistin-hoodie/10.webp"
  ],
  "badge": {
   "de": "NEU",
   "tr": "YENİ",
   "en": "NEW"
  },
  "name": {
   "de": "Hoodie Palästina × Türkei",
   "tr": "Filistin × Türkiye Hoodie",
   "en": "Hoodie Palestine × Türkiye"
  },
  "desc": {
   "de": "Schwerer Premium-Hoodie, schwarz, mit MU5A in Palästina- und Türkei-Flagge auf der Brust gestickt.",
   "tr": "Kalın premium hoodie, siyah, göğüste Filistin ve Türk bayraklı MU5A nakışı.",
   "en": "Heavy premium hoodie in black with MU5A in the Palestinian and Turkish flags embroidered on the chest."
  },
  "details": {
   "de": [
    "Cotton Heritage M2580, schwarz",
    "65 % ringgesponnene Baumwolle, 35 % Polyester, außen 100 % Baumwolle",
    "Stoffgewicht 288 g/m², innen weiches Fleece",
    "Kängurutasche, flache Kordeln, Unisex-Passform"
   ],
   "tr": [
    "Cotton Heritage M2580, siyah",
    "%65 ring penye pamuk, %35 polyester, dış yüzey %100 pamuk",
    "Kumaş ağırlığı 288 g/m², içi yumuşak polar",
    "Kanguru cep, yassı kordon, unisex kalıp"
   ],
   "en": [
    "Cotton Heritage M2580, black",
    "65% ring-spun cotton, 35% polyester, 100% cotton face",
    "Fabric weight 288 g/m², soft fleece inside",
    "Kangaroo pocket, flat drawcords, unisex fit"
   ]
  },
  "care": {
   "de": "Auf links bei 30 °C waschen, nicht in den Trockner, Stickerei nicht bügeln.",
   "tr": "Ters çevirip 30 °C'de yıkayın, kurutma makinesine atmayın, nakışı ütülemeyin.",
   "en": "Wash inside out at 30 °C, do not tumble dry, do not iron the embroidery."
  }
 },
 {
  "id": "klasik-hoodie",
  "price": 54.9,
  "sizes": [
   "S",
   "M",
   "L",
   "XL",
   "2XL",
   "3XL"
  ],
  "img": "img/urun/klasik-hoodie/1.webp",
  "images": [
   "img/urun/klasik-hoodie/1.webp",
   "img/urun/klasik-hoodie/2.webp",
   "img/urun/klasik-hoodie/3.webp",
   "img/urun/klasik-hoodie/4.webp",
   "img/urun/klasik-hoodie/5.webp",
   "img/urun/klasik-hoodie/6.webp",
   "img/urun/klasik-hoodie/7.webp",
   "img/urun/klasik-hoodie/8.webp",
   "img/urun/klasik-hoodie/9.webp",
   "img/urun/klasik-hoodie/10.webp"
  ],
  "badge": {
   "de": "NEU",
   "tr": "YENİ",
   "en": "NEW"
  },
  "name": {
   "de": "Hoodie MU5A Classic",
   "tr": "MU5A Klasik Hoodie",
   "en": "MU5A Classic Hoodie"
  },
  "desc": {
   "de": "Schwerer Premium-Hoodie, schwarz, mit MU5A in Weiß und gelber 5 auf der Brust gestickt.",
   "tr": "Kalın premium hoodie, siyah, göğüste beyaz MU5A ve sarı 5 nakışı.",
   "en": "Heavy premium hoodie in black with MU5A in white and a yellow 5 embroidered on the chest."
  },
  "details": {
   "de": [
    "Cotton Heritage M2580, schwarz",
    "65 % ringgesponnene Baumwolle, 35 % Polyester, außen 100 % Baumwolle",
    "Stoffgewicht 288 g/m², innen weiches Fleece",
    "Kängurutasche, flache Kordeln, Unisex-Passform"
   ],
   "tr": [
    "Cotton Heritage M2580, siyah",
    "%65 ring penye pamuk, %35 polyester, dış yüzey %100 pamuk",
    "Kumaş ağırlığı 288 g/m², içi yumuşak polar",
    "Kanguru cep, yassı kordon, unisex kalıp"
   ],
   "en": [
    "Cotton Heritage M2580, black",
    "65% ring-spun cotton, 35% polyester, 100% cotton face",
    "Fabric weight 288 g/m², soft fleece inside",
    "Kangaroo pocket, flat drawcords, unisex fit"
   ]
  },
  "care": {
   "de": "Auf links bei 30 °C waschen, nicht in den Trockner, Stickerei nicht bügeln.",
   "tr": "Ters çevirip 30 °C'de yıkayın, kurutma makinesine atmayın, nakışı ütülemeyin.",
   "en": "Wash inside out at 30 °C, do not tumble dry, do not iron the embroidery."
  }
 },
 {
  "id": "klasik-bere",
  "price": 24.9,
  "img": "img/urun/klasik-bere/black-1.webp",
  "badge": {
   "de": "9 FARBEN",
   "tr": "9 RENK",
   "en": "9 COLOURS"
  },
  "name": {
   "de": "Beanie MU5A Classic",
   "tr": "MU5A Klasik Bere",
   "en": "MU5A Classic Beanie"
  },
  "desc": {
   "de": "Weiche Strickmütze mit Umschlag, MU5A vorne gestickt. In 9 Farben – die Logofarbe passt sich an: auf dunklen Mützen weiß mit gelber 5, auf Gelb schwarz mit weißer 5, auf hellen Mützen schwarz mit gelber 5.",
   "tr": "Kıvrımlı, yumuşak örgü bere, önde MU5A nakışı. 9 renk – logo rengi bereye göre: koyu berelerde beyaz ve sarı 5, sarıda siyah ve beyaz 5, açık renklerde siyah ve sarı 5.",
   "en": "Soft cuffed knit beanie with MU5A embroidered on the front. In 9 colours – the logo adapts: white with a yellow 5 on dark beanies, black with a white 5 on yellow, black with a yellow 5 on light beanies."
  },
  "details": {
   "de": [
    "Yupoong 1501KC",
    "100 % Acryl",
    "Einheitsgröße, dehnbar",
    "Vorne gestickt"
   ],
   "tr": [
    "Yupoong 1501KC",
    "%100 akrilik",
    "Tek beden, esnek",
    "Önden nakışlı"
   ],
   "en": [
    "Yupoong 1501KC",
    "100% acrylic",
    "One size, stretchy",
    "Embroidered on the front"
   ]
  },
  "care": {
   "de": "Von Hand kalt waschen, liegend trocknen.",
   "tr": "Soğuk suyla elde yıkayın, yatay kurutun.",
   "en": "Hand wash cold, dry flat."
  },
  "colors": [
   {
    "id": "black",
    "hex": "#0c0c0c",
    "name": {
     "de": "Schwarz",
     "tr": "Siyah",
     "en": "Black"
    },
    "images": [
     "img/urun/klasik-bere/black-1.webp",
     "img/urun/klasik-bere/black-2.webp",
     "img/urun/klasik-bere/black-3.webp",
     "img/urun/klasik-bere/black-4.webp",
     "img/urun/klasik-bere/black-5.webp",
     "img/urun/klasik-bere/black-6.webp"
    ]
   },
   {
    "id": "navy",
    "hex": "#141323",
    "name": {
     "de": "Navy",
     "tr": "Lacivert",
     "en": "Navy"
    },
    "images": [
     "img/urun/klasik-bere/navy-1.webp",
     "img/urun/klasik-bere/navy-2.webp",
     "img/urun/klasik-bere/navy-3.webp",
     "img/urun/klasik-bere/navy-4.webp",
     "img/urun/klasik-bere/navy-5.webp",
     "img/urun/klasik-bere/navy-6.webp"
    ]
   },
   {
    "id": "dark-grey",
    "hex": "#2d2a2a",
    "name": {
     "de": "Dunkelgrau",
     "tr": "Koyu gri",
     "en": "Dark grey"
    },
    "images": [
     "img/urun/klasik-bere/dark-grey-1.webp",
     "img/urun/klasik-bere/dark-grey-2.webp",
     "img/urun/klasik-bere/dark-grey-3.webp",
     "img/urun/klasik-bere/dark-grey-4.webp",
     "img/urun/klasik-bere/dark-grey-5.webp",
     "img/urun/klasik-bere/dark-grey-6.webp"
    ]
   },
   {
    "id": "royal",
    "hex": "#222985",
    "name": {
     "de": "Royalblau",
     "tr": "Saks mavi",
     "en": "Royal blue"
    },
    "images": [
     "img/urun/klasik-bere/royal-1.webp",
     "img/urun/klasik-bere/royal-2.webp",
     "img/urun/klasik-bere/royal-3.webp",
     "img/urun/klasik-bere/royal-4.webp",
     "img/urun/klasik-bere/royal-5.webp",
     "img/urun/klasik-bere/royal-6.webp"
    ]
   },
   {
    "id": "red",
    "hex": "#b91616",
    "name": {
     "de": "Rot",
     "tr": "Kırmızı",
     "en": "Red"
    },
    "images": [
     "img/urun/klasik-bere/red-1.webp",
     "img/urun/klasik-bere/red-2.webp",
     "img/urun/klasik-bere/red-3.webp",
     "img/urun/klasik-bere/red-4.webp",
     "img/urun/klasik-bere/red-5.webp",
     "img/urun/klasik-bere/red-6.webp"
    ]
   },
   {
    "id": "spruce",
    "hex": "#005234",
    "name": {
     "de": "Tannengrün",
     "tr": "Çam yeşili",
     "en": "Spruce green"
    },
    "images": [
     "img/urun/klasik-bere/spruce-1.webp",
     "img/urun/klasik-bere/spruce-2.webp",
     "img/urun/klasik-bere/spruce-3.webp",
     "img/urun/klasik-bere/spruce-4.webp",
     "img/urun/klasik-bere/spruce-5.webp",
     "img/urun/klasik-bere/spruce-6.webp"
    ]
   },
   {
    "id": "gold",
    "hex": "#ffa913",
    "name": {
     "de": "Gelb",
     "tr": "Sarı",
     "en": "Yellow"
    },
    "images": [
     "img/urun/klasik-bere/gold-1.webp"
    ]
   },
   {
    "id": "heather-grey",
    "hex": "#a19f9b",
    "name": {
     "de": "Hellgrau",
     "tr": "Açık gri",
     "en": "Heather grey"
    },
    "images": [
     "img/urun/klasik-bere/heather-grey-1.webp"
    ]
   },
   {
    "id": "white",
    "hex": "#ffffff",
    "name": {
     "de": "Weiß",
     "tr": "Beyaz",
     "en": "White"
    },
    "images": [
     "img/urun/klasik-bere/white-1.webp"
    ]
   }
  ]
 },
 {
  "id": "filistin-bere",
  "price": 29.9,
  "img": "img/urun/filistin-bere/1.webp",
  "images": [
   "img/urun/filistin-bere/1.webp"
  ],
  "badge": {
   "de": "NEU",
   "tr": "YENİ",
   "en": "NEW"
  },
  "name": {
   "de": "Beanie Palästina × Türkei",
   "tr": "Filistin × Türkiye Bere",
   "en": "Beanie Palestine × Türkiye"
  },
  "desc": {
   "de": "Strickmütze mit Umschlag, schwarz, MU5A mit Palästina- und Türkei-Flagge gestickt.",
   "tr": "Kıvrımlı örgü bere, siyah, Filistin ve Türk bayraklı MU5A nakışı.",
   "en": "Cuffed knit beanie, black, MU5A embroidered with the Palestinian and Turkish flags."
  },
  "details": {
   "de": [
    "Otto Cap 82-404, schwarz",
    "100 % Acryl",
    "Einheitsgröße",
    "Vorne gestickt"
   ],
   "tr": [
    "Otto Cap 82-404, siyah",
    "%100 akrilik",
    "Tek beden",
    "Önden nakışlı"
   ],
   "en": [
    "Otto Cap 82-404, black",
    "100% acrylic",
    "One size",
    "Embroidered on the front"
   ]
  },
  "care": {
   "de": "Von Hand kalt waschen, liegend trocknen.",
   "tr": "Soğuk suyla elde yıkayın, yatay kurutun.",
   "en": "Hand wash cold, dry flat."
  }
 },
 {
  "id": "klasik-kep",
  "price": 29.9,
  "img": "img/urun/klasik-kep/1.webp",
  "images": [
   "img/urun/klasik-kep/1.webp",
   "img/urun/klasik-kep/2.webp",
   "img/urun/klasik-kep/3.webp",
   "img/urun/klasik-kep/4.webp",
   "img/urun/klasik-kep/5.webp",
   "img/urun/klasik-kep/6.webp",
   "img/urun/klasik-kep/7.webp",
   "img/urun/klasik-kep/8.webp"
  ],
  "name": {
   "de": "Dad Cap MU5A",
   "tr": "MU5A Dad Kep",
   "en": "MU5A Dad Cap"
  },
  "desc": {
   "de": "Klassische Dad Cap aus Baumwolle, schwarz. Vorne MU5A in Weiß mit roter 5 und rot-grüner Linie, hinten MU5A.COM.",
   "tr": "Pamuklu klasik dad kep, siyah. Önde beyaz MU5A, kırmızı 5 ve kırmızı-yeşil çizgi, arkada MU5A.COM.",
   "en": "Classic cotton dad cap in black. MU5A in white with a red 5 and a red-green line on the front, MU5A.COM on the back."
  },
  "details": {
   "de": [
    "Yupoong 6245CM, schwarz",
    "100 % Chino-Baumwoll-Twill",
    "Unstrukturiert, verstellbar mit Metallschnalle",
    "Vorne und hinten bestickt"
   ],
   "tr": [
    "Yupoong 6245CM, siyah",
    "%100 chino pamuk twill",
    "Yapısız, metal tokayla ayarlanabilir",
    "Ön ve arka nakışlı"
   ],
   "en": [
    "Yupoong 6245CM, black",
    "100% chino cotton twill",
    "Unstructured, adjustable metal buckle",
    "Embroidered front and back"
   ]
  },
  "care": {
   "de": "Nur von Hand mit kaltem Wasser reinigen.",
   "tr": "Sadece soğuk suyla elde yıkayın.",
   "en": "Hand wash cold only."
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
