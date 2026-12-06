// Nartugan Film Festivali — Merkezi Veri Dosyası (TR / EN)
// İleride yeni film, finalist veya kazanan eklemek için sadece bu dosyayı güncelleyebilirsin.

const NARTUGAN_CONFIG = {
  festivalName: {
    tr: "Nartugan Film Festivali",
    en: "Nartugan Film Festival"
  },
  tagline: {
    tr: "21 Aralık Gün Dönümünde · Bir Hafta Gösterim · Bir Gala Gecesi",
    en: "Winter Solstice on December 21 · One Week of Screenings · One Gala Night"
  },
  filmFreewayUrl: "https://filmfreeway.com/",
  symbolicFee: "$1",
  archiveYears: [2021, 2022, 2023, 2024, 2025],
  mainGroups: [
    { id: "yerli", label: { tr: "Yerli (Türk Dünyası)", en: "Turkic World (Local)" } },
    { id: "uluslararasi", label: { tr: "Uluslararası", en: "International" } }
  ],
  subCategories: [
    { id: "uzun-film", label: { tr: "Uzun Film", en: "Feature Film" } },
    { id: "kisa-film", label: { tr: "Kısa Film", en: "Short Film" } },
    { id: "uzun-belgesel", label: { tr: "Uzun Belgesel", en: "Feature Documentary" } },
    { id: "kisa-belgesel", label: { tr: "Kısa Belgesel", en: "Short Documentary" } }
  ]
};

// Güncel seçki örnek filmleri (gerçek seçki geldikçe buradan düzenlenir)
const CURRENT_FILMS = [
  {
    id: "sample-yerli-1",
    group: "yerli",
    category: "uzun-film",
    title: { tr: "Örnek Uzun Film (Türk Dünyası)", en: "Sample Feature Film (Turkic World)" },
    director: "Yönetmen Adı",
    countryOrRegion: { tr: "Türk Dünyası", en: "Turkic World" },
    year: 2026,
    poster: "assets/img/placeholder-poster.jpg",
    synopsis: {
      tr: "Güncel seçki açıklandığında film özeti ve gösterim/gala notu burada yer alacak.",
      en: "Film synopsis and screening/gala notes will appear here once the selection is announced."
    }
  },
  {
    id: "sample-intl-1",
    group: "uluslararasi",
    category: "kisa-belgesel",
    title: { tr: "Örnek Kısa Belgesel (Uluslararası)", en: "Sample Short Documentary (International)" },
    director: "Director Name",
    countryOrRegion: { tr: "Uluslararası", en: "International" },
    year: 2026,
    poster: "assets/img/placeholder-poster.jpg",
    synopsis: {
      tr: "Uluslararası seçki kısa belgesel özeti burada görüntülenecek.",
      en: "International selection short documentary synopsis will appear here."
    }
  }
];

// 2021–2025 Arşiv: Yıl bazlı Kazananlar ve Finalistler
const ARCHIVE_BY_YEAR = {
  2021: {
    winners: [],
    finalists: []
  },
  2022: {
    winners: [],
    finalists: []
  },
  2023: {
    winners: [],
    finalists: []
  },
  2024: {
    winners: [],
    finalists: []
  },
  2025: {
    winners: [],
    finalists: []
  }
};
