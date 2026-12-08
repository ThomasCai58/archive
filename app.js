(() => {
  const data = window.SITE_DATA;
  const app = document.getElementById("app");
  const langBtn = document.getElementById("lang-toggle");
  const navWorks = document.getElementById("nav-works");
  const navAbout = document.getElementById("nav-about");

  let lang = localStorage.getItem("xingsu_lang") || "zh";
  let viewMode = "editorial"; // "editorial" | "index"
  let activePlates = [];
  let lbIndex = 0;

  const t = {
    zh: {
      works: "作品集",
      about: "关于",
      archiveKicker: "摄影集档案 / PHOTOBOOK ARCHIVE",
      seriesCount: (n) => `${n} 部作品集`,
      platesCount: (n) => `${n} 张图版`,
      viewSeries: "进入画册",
      upcomingLeft: "ARCHIVE IN PROGRESS",
      upcomingRight: "更多摄影集整理中",
      backToWorks: "← 返回作品集",
      modeEditorial: "画册编排",
      modeIndex: "图版索引",
      hint: "点击图片全屏查看 · 键盘 ← → 翻页",
      aboutSub: "PHOTOGRAPHER · BEIJING",
      langNext: "EN"
    },
    en: {
      works: "WORKS",
      about: "ABOUT",
      archiveKicker: "PHOTOBOOK ARCHIVE",
      seriesCount: (n) => `${n} ${n === 1 ? "SERIES" : "SERIES"}`,
      platesCount: (n) => `${n} PLATES`,
      viewSeries: "VIEW SERIES",
      upcomingLeft: "ARCHIVE IN PROGRESS",
      upcomingRight: "MORE MONOGRAPHS FORTHCOMING",
      backToWorks: "← BACK TO WORKS",
      modeEditorial: "EDITORIAL",
      modeIndex: "INDEX",
      hint: "Click any plate to enlarge · Use ← → keys",
      aboutSub: "PHOTOGRAPHER · BEIJING",
      langNext: "中文"
    }
  };

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function flattenPlates(book) {
    const list = [];
    book.sequence.forEach((item) => {
      if (item.file) {
        list.push({
          num: list.length + 1,
          full: `${book.assetBase}/full/${item.file}`,
          thumb: `${book.assetBase}/thumb/${item.file}`
        });
      } else if (item.files) {
        item.files.forEach((f) => {
          list.push({
            num: list.length + 1,
            full: `${book.assetBase}/full/${f}`,
            thumb: `${book.assetBase}/thumb/${f}`
          });
        });
      }
    });
    return list;
  }

  function updateHeader() {
    const copy = t[lang];
    navWorks.textContent = copy.works;
    navAbout.textContent = copy.about;
    langBtn.textContent = copy.langNext;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    const hash = location.hash || "#works";
    navWorks.classList.toggle("active", !hash.startsWith("#about"));
    navAbout.classList.toggle("active", hash.startsWith("#about"));
  }

  function renderWorks() {
    const copy = t[lang];
    const cardsHtml = data.books
      .map((book) => {
        const plates = flattenPlates(book);
        const excerpt =
          lang === "zh"
            ? book.excerptZh || book.introZh[0]
            : book.excerptEn || book.introEn[0];
        const loc = lang === "zh" ? book.locationZh : book.locationEn;
        return `
          <article class="book-card">
            <a class="book-card-media" href="#series/${book.id}">
              <img src="${book.assetBase}/full/${book.cover}" alt="${book.titleZh} / ${book.titleEn}" loading="eager">
            </a>
            <div class="book-card-info">
              <div class="book-card-meta">${book.number} &nbsp;&middot;&nbsp; ${loc} &nbsp;&middot;&nbsp; ${book.year} &nbsp;&middot;&nbsp; ${copy.platesCount(plates.length)}</div>
              <h1 class="book-card-title-zh">${book.titleZh}</h1>
              <div class="book-card-title-en">${book.titleEn}</div>
              <p class="book-card-excerpt ${lang === "en" ? "is-en" : ""}">${excerpt}</p>
              <a class="book-card-cta" href="#series/${book.id}">${copy.viewSeries} &nbsp;&rarr;</a>
            </div>
          </article>
        `;
      })
      .join("");

    app.innerHTML = `
      <section class="archive-section">
        <div class="archive-header">
          <span class="archive-kicker">${copy.archiveKicker}</span>
          <span class="archive-count">${copy.seriesCount(data.books.length)}</span>
        </div>
        <div class="books-list">
          ${cardsHtml}
        </div>
        <div class="archive-upcoming">
          <span>${copy.upcomingLeft}</span>
          <span>${copy.upcomingRight}</span>
        </div>
      </section>
    `;
  }

  function renderSeries(bookId) {
    const book = data.books.find((b) => b.id === bookId) || data.books[0];
    const copy = t[lang];
    activePlates = flattenPlates(book);
    const introParas = (lang === "zh" ? book.introZh : book.introEn)
      .map((p) => `<p>${p}</p>`)
      .join("");
    const subtitle = lang === "zh" ? book.subtitleZh : book.subtitleEn;
    const loc = lang === "zh" ? book.locationZh : book.locationEn;

    let bodyHtml = "";
    if (viewMode === "editorial") {
      let plateCursor = 0;
      const blocks = book.sequence
        .map((item) => {
          if (item.layout === "diptych" || item.layout === "square-diptych") {
            const p1 = activePlates[plateCursor++];
            const p2 = activePlates[plateCursor++];
            return `
              <div class="plate-block layout-${item.layout}">
                <div class="diptych-row">
                  <figure class="plate-frame" data-open-lb="${p1.num - 1}">
                    <img src="${p1.full}" alt="Plate ${pad(p1.num)}" loading="lazy">
                  </figure>
                  <figure class="plate-frame" data-open-lb="${p2.num - 1}">
                    <img src="${p2.full}" alt="Plate ${pad(p2.num)}" loading="lazy">
                  </figure>
                </div>
                <div class="plate-caption">${pad(p1.num)} &ndash; ${pad(p2.num)}</div>
              </div>
            `;
          } else {
            const p = activePlates[plateCursor++];
            return `
              <div class="plate-block layout-${item.layout}">
                <figure class="plate-frame" data-open-lb="${p.num - 1}">
                  <img src="${p.full}" alt="Plate ${pad(p.num)}" loading="${p.num <= 2 ? "eager" : "lazy"}">
                  <figcaption class="plate-caption">${pad(p.num)}</figcaption>
                </figure>
              </div>
            `;
          }
        })
        .join("");
      bodyHtml = `<div class="editorial-stream">${blocks}</div>`;
    } else {
      const items = activePlates
        .map(
          (p, i) => `
          <figure class="contact-item" data-open-lb="${i}">
            <div class="contact-thumb">
              <img src="${p.thumb}" alt="Plate ${pad(p.num)}" loading="lazy">
            </div>
            <figcaption class="contact-num">${pad(p.num)}</figcaption>
          </figure>
        `
        )
        .join("");
      bodyHtml = `
        <div class="index-grid-wrap">
          <div class="contact-grid">${items}</div>
        </div>
      `;
    }

    app.innerHTML = `
      <section class="series-hero">
        <a href="#works" class="series-back">${copy.backToWorks}</a>
        <div class="series-heading">
          <h1 class="series-title-zh">${book.titleZh}</h1>
          <div class="series-title-en">${book.titleEn}</div>
          <div class="series-meta-line">${subtitle} &nbsp;&middot;&nbsp; ${loc} &nbsp;&middot;&nbsp; ${book.year} &nbsp;&middot;&nbsp; ${copy.platesCount(activePlates.length)}</div>
        </div>
        <div class="series-intro ${lang === "en" ? "is-en" : ""}">
          ${introParas}
        </div>
      </section>

      <div class="series-controls">
        <div class="mode-tabs">
          <button type="button" class="mode-tab ${viewMode === "editorial" ? "active" : ""}" data-mode="editorial">${copy.modeEditorial}</button>
          <button type="button" class="mode-tab ${viewMode === "index" ? "active" : ""}" data-mode="index">${copy.modeIndex}</button>
        </div>
        <span class="controls-hint">${copy.hint}</span>
      </div>

      ${bodyHtml}
    `;

    app.querySelectorAll(".mode-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        viewMode = btn.dataset.mode;
        renderSeries(book.id);
      });
    });

    app.querySelectorAll("[data-open-lb]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(Number(el.dataset.openLb));
      });
    });
  }

  function renderAbout() {
    const copy = t[lang];
    const a = data.author;
    const bioParas = (lang === "zh" ? a.bioZh : a.bioEn)
      .map((p) => `<p>${p}</p>`)
      .join("");
    const linksHtml = a.links
      .map(
        (l) => `
        <div class="about-link-row">
          <span class="about-link-label">${l.label}</span>
          <a href="${l.href}" target="_blank" rel="noopener">${l.value}</a>
        </div>
      `
      )
      .join("");

    app.innerHTML = `
      <section class="about-section">
        <h1 class="about-title">${a.zh}</h1>
        <div class="about-sub">${a.en.toUpperCase()} &nbsp;&middot;&nbsp; ${copy.aboutSub}</div>
        <div class="about-body ${lang === "en" ? "is-en" : ""}">
          ${bioParas}
        </div>
        <div class="about-links">
          ${linksHtml}
        </div>
      </section>
    `;
  }

  function route() {
    updateHeader();
    const hash = location.hash || "#works";
    if (hash.startsWith("#series/")) {
      const id = hash.replace("#series/", "");
      renderSeries(id);
    } else if (hash.startsWith("#about")) {
      renderAbout();
    } else {
      renderWorks();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // --- Lightbox ---
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCounter = document.getElementById("lb-counter");
  const lbThemeBtn = document.getElementById("lb-theme-toggle");

  function showSlide(index) {
    if (!activePlates.length) return;
    lbIndex = (index + activePlates.length) % activePlates.length;
    const plate = activePlates[lbIndex];
    lbImg.src = plate.full;
    lbImg.alt = `Plate ${pad(plate.num)}`;
    lbCounter.textContent = `${pad(plate.num)} / ${pad(activePlates.length)}`;
  }

  function openLightbox(index) {
    showSlide(index);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => showSlide(lbIndex - 1));
  document.getElementById("lb-next").addEventListener("click", () => showSlide(lbIndex + 1));
  lbThemeBtn.addEventListener("click", () => {
    const isDark = lb.classList.toggle("lb-dark");
    lbThemeBtn.textContent = isDark ? "LIGHT" : "DARK";
  });

  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showSlide(lbIndex + 1);
    if (e.key === "ArrowLeft") showSlide(lbIndex - 1);
  });

  langBtn.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    localStorage.setItem("xingsu_lang", lang);
    route();
  });

  window.addEventListener("hashchange", route);
  route();
})();
