/* Aligno website — rendering and interactions */
(function () {
  const LANG_ORDER = ["en", "zh", "de", "fr", "es", "ja", "ru"];
  const HTML_LANG = { en: "en", zh: "zh-CN", de: "de", fr: "fr", es: "es", ja: "ja", ru: "ru" };
  const STORAGE_KEY = "aligno-site-lang";

  const DEMO_LAYOUTS = {
    tl:      { x: 0, y: 0, w: 50, h: 50, keys: "⌃⌥U", desc: "layoutTl", mx: 0, my: 0, mw: .5, mh: .5 },
    t:       { x: 0, y: 0, w: 100, h: 50, keys: "⌃⌥↑", desc: "layoutT", mx: 0, my: 0, mw: 1, mh: .5 },
    tr:      { x: 50, y: 0, w: 50, h: 50, keys: "⌃⌥I", desc: "layoutTr", mx: .5, my: 0, mw: .5, mh: .5 },
    l:       { x: 0, y: 0, w: 50, h: 100, keys: "⌃⌥←", desc: "layoutL", mx: 0, my: 0, mw: .5, mh: 1 },
    c:       { x: 33.333, y: 0, w: 33.334, h: 100, keys: "⌃⌥C", desc: "layoutC", mx: .333, my: 0, mw: .334, mh: 1 },
    r:       { x: 50, y: 0, w: 50, h: 100, keys: "⌃⌥→", desc: "layoutR", mx: .5, my: 0, mw: .5, mh: 1 },
    bl:      { x: 0, y: 50, w: 50, h: 50, keys: "⌃⌥J", desc: "layoutBl", mx: 0, my: .5, mw: .5, mh: .5 },
    b:       { x: 0, y: 50, w: 100, h: 50, keys: "⌃⌥↓", desc: "layoutB", mx: 0, my: .5, mw: 1, mh: .5 },
    br:      { x: 50, y: 50, w: 50, h: 50, keys: "⌃⌥K", desc: "layoutBr", mx: .5, my: .5, mw: .5, mh: .5 },
    thirds:  { x: 0, y: 0, w: 33.333, h: 100, keys: "⌃⌥D", desc: "layoutL", mx: 0, my: 0, mw: .333, mh: 1 },
    max:     { x: 0, y: 0, w: 100, h: 100, keys: "⌃⌥↩", desc: "extraMaximize", mx: 0, my: 0, mw: 1, mh: 1 },
    restore: { x: 8, y: 14, w: 38, h: 68, keys: "⌃⌥⌫", desc: "extraRestore", mx: 0, my: 0, mw: .38, mh: .68 }
  };

  let current = detectLanguage();
  let activeLayout = "l";

  function detectLanguage() {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl && LANGS[fromUrl]) return fromUrl;
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* private mode */ }
    if (saved && LANGS[saved]) return saved;
    const nav = (navigator.language || "").toLowerCase();
    if (nav.startsWith("zh")) return "zh";
    if (nav.startsWith("de")) return "de";
    if (nav.startsWith("fr")) return "fr";
    if (nav.startsWith("es")) return "es";
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("ru")) return "ru";
    return "en";
  }

  function t(key) {
    return (LANGS[current] && LANGS[current][key]) || LANGS.en[key] || key;
  }

  function buildSelect() {
    const select = document.getElementById("lang-switch");
    select.innerHTML = LANG_ORDER.map(code =>
      `<option value="${code}"${code === current ? " selected" : ""}>${LANGS[code].name}</option>`
    ).join("");
    select.addEventListener("change", function () {
      current = this.value;
      try { localStorage.setItem(STORAGE_KEY, current); } catch (e) { /* private mode */ }
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", current);
        window.history.replaceState({}, "", url);
      } catch (e) { /* file:// preview */ }
      render();
    });
  }

  function buildDemo() {
    const grid = document.getElementById("layout-grid");
    grid.innerHTML = ["tl", "t", "tr", "l", "c", "r", "bl", "b", "br"].map(key => {
      const l = DEMO_LAYOUTS[key];
      return `<button type="button" class="layout-btn" data-layout="${key}" title="${t(l.desc)}" aria-label="${t(l.desc)}" style="--mx:${l.mx};--my:${l.my};--mw:${l.mw};--mh:${l.mh}"></button>`;
    }).join("");

    const extras = document.getElementById("layout-extras");
    extras.innerHTML = ["thirds", "max", "restore"].map(key =>
      `<button type="button" class="extra-btn" data-layout="${key}" title="${t(DEMO_LAYOUTS[key].desc)}">${t(key === "thirds" ? "extraThirds" : key === "max" ? "extraMaximize" : "extraRestore")}</button>`
    ).join("");

    document.querySelectorAll("[data-layout]").forEach(btn => {
      btn.addEventListener("click", function () { applyLayout(this.dataset.layout); });
    });
  }

  function applyLayout(key) {
    const l = DEMO_LAYOUTS[key];
    if (!l) return;
    activeLayout = key;
    const pane = document.getElementById("demo-pane");
    pane.style.left = `calc(${l.x}% + 4px)`;
    pane.style.top = `calc(${l.y}% + 4px)`;
    pane.style.width = `calc(${l.w}% - 8px)`;
    pane.style.height = `calc(${l.h}% - 8px)`;
    document.getElementById("demo-keys").textContent = l.keys;
    document.getElementById("demo-desc").textContent = t(l.desc);
    document.querySelectorAll("[data-layout]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.layout === key);
    });
  }

  function render() {
    const dict = LANGS[current] || LANGS.en;
    document.documentElement.lang = HTML_LANG[current] || "en";
    document.title = t("docTitle");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("metaDesc"));

    document.querySelectorAll("[data-i18n]").forEach(node => {
      node.textContent = t(node.dataset.i18n);
    });

    document.getElementById("feature-grid").innerHTML = dict.features.map(f => `
      <article class="feature-card">
        <div class="feature-icon"><svg aria-hidden="true"><use href="#${f.icon}"></use></svg></div>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
      </article>`).join("");

    document.getElementById("shortcut-groups").innerHTML = dict.shortcutGroups.map(g => `
      <article class="shortcut-card">
        <h3>${g.title}</h3>
        ${g.items.map(([keys, label]) => `<div class="shortcut-row"><span>${label}</span><kbd>${keys}</kbd></div>`).join("")}
      </article>`).join("");

    const checks = `<svg aria-hidden="true"><use href="#i-check"></use></svg>`;
    document.getElementById("free-list").innerHTML = dict.freeFeatures.map(f => `<li>${checks}<span>${f}</span></li>`).join("");
    document.getElementById("pro-list").innerHTML = dict.proFeatures.map(f => `<li>${checks}<span>${f}</span></li>`).join("");

    document.getElementById("step-grid").innerHTML = dict.steps.map((s, i) => `
      <article class="step">
        <div class="step-num">${String(i + 1).padStart(2, "0")}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </article>`).join("");

    document.getElementById("faq-list").innerHTML = dict.faqs.map(f =>
      `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");

    buildDemo();
    applyLayout(activeLayout);

    const proUrl = current === "zh" ? SITE_CONFIG.PRO_URL_ZH : SITE_CONFIG.PRO_URL_EN;
    document.getElementById("pro-cta").href = proUrl;
    document.getElementById("download-pro").href = proUrl;

    const recover = document.querySelector('.footer-links a[href*="my-licenses"]');
    if (recover) recover.href = SITE_CONFIG.RECOVER_URL;

    const freeHref = SITE_CONFIG.FREE_DOWNLOAD_URL;
    const freeCta = document.getElementById("free-cta");
    const downloadFree = document.getElementById("hero-download");
    if (freeHref) {
      freeCta.href = freeHref;
      freeCta.removeAttribute("disabled");
      downloadFree.href = freeHref;
      downloadFree.removeAttribute("disabled");
      downloadFree.querySelector("span").textContent = t("downloadFree");
    } else {
      freeCta.href = "#download";
      downloadFree.href = "#editions";
      downloadFree.setAttribute("disabled", "true");
      downloadFree.querySelector("span").textContent = t("downloadSoon");
    }

    document.getElementById("lang-switch").value = current;
  }

  buildSelect();
  render();
})();
