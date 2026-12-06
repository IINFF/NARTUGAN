// Nartugan Film Festivali — Türkçe (TR) ve İngilizce (EN) Dil Sözlüğü

const I18N_TEXTS = {
  tr: {
    navHome: "Ana Sayfa",
    navProgram: "Program / Seçki",
    navGala: "21 Aralık & Gala",
    navApply: "Başvuru",
    navAbout: "Hakkımızda",
    navContact: "İletişim",
    btnProgram: "Programı ve Seçkiyi Gör",
    btnApplyFilmFreeway: "FilmFreeway Üzerinden Başvur ($1)",
    heroBadge: "21 Aralık Gün Dönümü",
    heroTitle: "Nartugan Film Festivali",
    heroSubtitle: "Her yıl 21 Aralık gün dönümünde; bir haftalık film gösterimi ve bir gala gecesi.",
    heroNote: "Bilet satışı yok · Para ödülü yok · Yığılmayı önleyen $1 sembolik başvuru ücreti",
    sectionFeaturedTitle: "Güncel Seçki Öne Çıkanlar",
    sectionStructureTitle: "Festival Yapısı",
    cardWeekTitle: "Bir Hafta Film Gösterimi",
    cardWeekDesc: "21 Aralık gün dönümü ekseninde Yerli (Türk Dünyası) ve Uluslararası seçkiden uzun film, kısa film, uzun belgesel ve kısa belgesel gösterimleri.",
    cardGalaTitle: "Bir Gala Gecesi",
    cardGalaDesc: "Gün dönümünün anlamıyla buluşan özel gala gecesi; bilet satışı ve maddi ödül kaygısı olmadan sinemanın bir araya gelişi.",
    cardApplyTitle: "$1 Sembolik Başvuru",
    cardApplyDesc: "Başvurular FilmFreeway üzerinden alınır. Sembolik $1 ücret yalnızca yüksek hacimli yığılmaları önlemek içindir.",
    programTitle: "Program / Seçki & Arşiv",
    programSubtitle: "Yerli (Türk Dünyası) ve Uluslararası kategoriler ile 2021–2025 arşivi.",
    tabCurrentSelection: "Güncel Seçki",
    tabArchive: "Geçmiş Yıllar Arşivi (2021–2025)",
    allGroups: "Tüm Kategoriler",
    allCategories: "Tüm Türler",
    winnersTitle: "Kazanan Filmler",
    finalistsTitle: "Finalistler",
    emptyArchiveYear: "Bu yıl için henüz kayıt girilmedi.",
    footerRights: "Nartugan Film Festivali · Tüm hakları saklıdır."
  },
  en: {
    navHome: "Home",
    navProgram: "Program / Selection",
    navGala: "Dec 21 & Gala",
    navApply: "Submissions",
    navAbout: "About",
    navContact: "Contact",
    btnProgram: "View Program & Selection",
    btnApplyFilmFreeway: "Submit via FilmFreeway ($1)",
    heroBadge: "December 21 Winter Solstice",
    heroTitle: "Nartugan Film Festival",
    heroSubtitle: "Every year on the December 21 winter solstice: one week of film screenings and one gala night.",
    heroNote: "No ticket sales · No cash prizes · Symbolic $1 submission fee to prevent flood entries",
    sectionFeaturedTitle: "Current Selection Highlights",
    sectionStructureTitle: "Festival Structure",
    cardWeekTitle: "One Week of Screenings",
    cardWeekDesc: "Centered on the December 21 solstice, featuring feature films, short films, feature documentaries, and short documentaries across Turkic World and International sections.",
    cardGalaTitle: "One Gala Night",
    cardGalaDesc: "A special gala night marking the solstice—bringing cinema together without commercial ticket walls or cash prizes.",
    cardApplyTitle: "$1 Symbolic Submission",
    cardApplyDesc: "Submissions are handled through FilmFreeway. The symbolic $1 fee exists solely to prevent high-volume spam submissions.",
    programTitle: "Program / Selection & Archive",
    programSubtitle: "Turkic World and International sections alongside the 2021–2025 archive.",
    tabCurrentSelection: "Current Selection",
    tabArchive: "Past Editions Archive (2021–2025)",
    allGroups: "All Sections",
    allCategories: "All Formats",
    winnersTitle: "Winners",
    finalistsTitle: "Finalists",
    emptyArchiveYear: "No entries recorded for this year yet.",
    footerRights: "Nartugan Film Festival · All rights reserved."
  }
};

function getSavedLang() {
  const saved = localStorage.getItem("nartugan_lang");
  return saved === "en" ? "en" : "tr";
}

function setSavedLang(lang) {
  localStorage.setItem("nartugan_lang", lang === "en" ? "en" : "tr");
}

function t(key) {
  const lang = getSavedLang();
  return (I18N_TEXTS[lang] && I18N_TEXTS[lang][key]) || I18N_TEXTS.tr[key] || key;
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang-btn") === getSavedLang();
    btn.classList.toggle("active", isActive);
  });
}
