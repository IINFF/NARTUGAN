// Nartugan Film Festivali — Seçki Filtreleme, Arşiv ve Dil Yöneticisi

function initLanguageSwitch() {
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang-btn");
      setSavedLang(lang);
      applyTranslations();
      renderAllDynamicSections();
    });
  });
  applyTranslations();
}

function getGroupLabel(groupId) {
  const lang = getSavedLang();
  const found = NARTUGAN_CONFIG.mainGroups.find((g) => g.id === groupId);
  return found ? found.label[lang] : groupId;
}

function getCategoryLabel(catId) {
  const lang = getSavedLang();
  const found = NARTUGAN_CONFIG.subCategories.find((c) => c.id === catId);
  return found ? found.label[lang] : catId;
}

function createFilmCard(film) {
  const lang = getSavedLang();
  const title = film.title?.[lang] || film.title?.tr || film.title || "";
  const synopsis = film.synopsis?.[lang] || film.synopsis?.tr || "";
  const region = film.countryOrRegion?.[lang] || film.countryOrRegion?.tr || film.countryOrRegion || "";

  return `
    <article class="card">
      <div class="poster-box">
        <img src="${film.poster || "assets/img/placeholder-poster.jpg"}" alt="${title}" />
      </div>
      <div class="meta-tags">
        <span class="tag">${getGroupLabel(film.group)}</span>
        <span class="tag">${getCategoryLabel(film.category)}</span>
        ${region ? `<span class="tag">${region}</span>` : ""}
      </div>
      <h3>${title}</h3>
      ${film.director ? `<p><strong>${lang === "en" ? "Director" : "Yönetmen"}:</strong> ${film.director}</p>` : ""}
      ${synopsis ? `<p style="margin-top:8px;">${synopsis}</p>` : ""}
    </article>
  `;
}

function renderFeaturedFilms() {
  const container = document.getElementById("featured-films");
  if (!container || typeof CURRENT_FILMS === "undefined") return;
  const items = CURRENT_FILMS.slice(0, 3);
  container.innerHTML = items.map(createFilmCard).join("");
}

function initProgramAndArchive() {
  const programContainer = document.getElementById("program-films");
  const archiveContainer = document.getElementById("archive-content");
  if (!programContainer && !archiveContainer) return;

  let activeGroup = "all";
  let activeCategory = "all";
  let activeYear = NARTUGAN_CONFIG.archiveYears[NARTUGAN_CONFIG.archiveYears.length - 1] || 2025;

  // Sekme geçişi (Güncel Seçki / 2021-2025 Arşiv)
  document.querySelectorAll("[data-program-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      document.querySelectorAll("[data-program-tab]").forEach((b) => b.classList.remove("active"));
      tabBtn.classList.add("active");
      const target = tabBtn.getAttribute("data-program-tab");
      document.querySelectorAll("[data-program-panel]").forEach((panel) => {
        panel.style.display = panel.getAttribute("data-program-panel") === target ? "block" : "none";
      });
    });
  });

  // Kategori ve tür filtre butonları
  document.querySelectorAll("[data-filter-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter-group]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeGroup = btn.getAttribute("data-filter-group");
      renderFilteredFilms();
    });
  });

  document.querySelectorAll("[data-filter-category]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter-category]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-filter-category");
      renderFilteredFilms();
    });
  });

  // 2021–2025 Yıl butonları
  document.querySelectorAll("[data-archive-year]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-archive-year]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeYear = Number(btn.getAttribute("data-archive-year"));
      renderArchiveYear();
    });
  });

  function renderFilteredFilms() {
    if (!programContainer || typeof CURRENT_FILMS === "undefined") return;
    const filtered = CURRENT_FILMS.filter((film) => {
      const groupOk = activeGroup === "all" || film.group === activeGroup;
      const catOk = activeCategory === "all" || film.category === activeCategory;
      return groupOk && catOk;
    });

    if (filtered.length === 0) {
      programContainer.innerHTML = `<p class="card">${
        getSavedLang() === "en"
          ? "No films match the selected filter yet."
          : "Seçilen filtreye uygun film kaydı henüz bulunmuyor."
      }</p>`;
      return;
    }

    programContainer.innerHTML = filtered.map(createFilmCard).join("");
  }

  function renderArchiveYear() {
    if (!archiveContainer || typeof ARCHIVE_BY_YEAR === "undefined") return;
    const yearData = ARCHIVE_BY_YEAR[activeYear] || { winners: [], finalists: [] };
    const winners = yearData.winners || [];
    const finalists = yearData.finalists || [];

    if (winners.length === 0 && finalists.length === 0) {
      archiveContainer.innerHTML = `<div class="card"><h3>${activeYear}</h3><p>${t("emptyArchiveYear")}</p></div>`;
      return;
    }

    const winnersHtml = winners.length
      ? `<h3 class="section-title" style="margin-top:12px;">${t("winnersTitle")} (${activeYear})</h3><div class="grid-2">${winners
          .map(createFilmCard)
          .join("")}</div>`
      : "";

    const finalistsHtml = finalists.length
      ? `<h3 class="section-title" style="margin-top:28px;">${t("finalistsTitle")} (${activeYear})</h3><div class="grid-3">${finalists
          .map(createFilmCard)
          .join("")}</div>`
      : "";

    archiveContainer.innerHTML = winnersHtml + finalistsHtml;
  }

  renderFilteredFilms();
  renderArchiveYear();
}

function renderAllDynamicSections() {
  renderFeaturedFilms();
  initProgramAndArchive();
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguageSwitch();
  renderAllDynamicSections();
});
