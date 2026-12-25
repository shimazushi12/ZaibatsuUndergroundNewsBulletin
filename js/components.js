/* ==========================================================================
   Components: every repeated piece of the site, as functions that return HTML.
   ========================================================================== */
(() => {
  const Z = window.ZUNB, { esc, link, $, $$ } = Z;

  const ICONS = {
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
    save: '<path d="M6 3.5h12v17l-6-4.6-6 4.6z"/>',
    light: '<path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/>',
    dark: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    menu: '<path d="M3 8h18M3 16h18"/>', close: '<path d="M5 5l14 14M19 5 5 19"/>',
    pause: '<path d="M9 6v12M15 6v12"/>', play: '<path d="M8 5.5v13l10-6.5z"/>',
    prev: '<path d="M20 12H4M10 6l-6 6 6 6"/>', next: '<path d="M4 12h16M14 6l6 6-6 6"/>'
  };
  const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

  /* A photograph. The site looks for the file as .jpg, then as .png. Until one
     is there, the frame shows the name to save it under. */
  const missing = (Z.missing = new Set());
  const slot = (src) => `<div class="slot"><b>Photo</b><span>${esc(src)}</span></div>`;
  const pic = (p, { ratio = "3/2", cls = "", eager = false, reveal = true, color = p.color || Z.site.photos === "color" } = {}) => {
    const none = missing.has(p.src);
    return `<div class="pic ${cls} ${color ? "" : "bw"} ${none ? "is-empty" : ""}" ${reveal ? "data-reveal" : ""} style="--ratio:${ratio};--focus:${p.focus || "50% 50%"}">${none ? slot(p.src) : `<img src="${Z.img(esc(p.src))}" alt="${esc(p.alt || p.caption || "")}" data-file="${esc(p.src)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`}</div>`;
  };
  document.addEventListener("error", (e) => {
    const im = e.target;
    if (!(im instanceof HTMLImageElement) || !im.dataset.file) return;
    const file = im.dataset.file;
    const next = Z.imgPaths(file)[(im.dataset.tried = Number(im.dataset.tried || 0) + 1)];
    if (next) { im.src = next; return; }
    missing.add(file);
    im.parentElement.classList.add("is-empty");
    im.outerHTML = slot(file);
  }, true);

  /* A headline split into words so it can rise into place. */
  const words = (t) => esc(t).split(" ").map((w) => `<span class="w"><span>${w}</span></span>`).join(" ");
  const headline = (t, tag = "h1", cls = "", attrs = "") => `<${tag} class="head ${cls}" data-words ${attrs}>${words(t)}</${tag}>`;

  const status = (a) => (a.status ? `<span class="status">${a.status === "breaking" ? "Breaking" : "Developing"}</span>` : "");
  const catLink = (a) => `<a class="cat" href="${link("category", { id: a.cat })}">${Z.categories[a.cat].name}</a>`;
  const meta = (a, { cat = true, by = false, time = false } = {}) =>
    `<p class="meta">${status(a)}${cat ? catLink(a) : ""}${by ? `<span>${esc(Z.authors[a.author].name)}</span>` : ""}<time datetime="${a.date}">${Z.date.short(a.date)}${time ? ", " + Z.date.time(a.date) : ""}</time></p>`;
  const to = (a) => link("article", { id: a.id });

  /* Story previews. Each has its own job, so a page never repeats one shape. */
  const story = {
    /* photo above, words below */
    stack: (a, o = {}) => `<article class="story stack ${o.cls || ""}"><a class="cover" href="${to(a)}" tabindex="-1" aria-hidden="true">${pic(a.photo, { ratio: o.ratio || "3/2" })}</a>${meta(a, o)}<h3 class="${o.size || "t-m"}"><a href="${to(a)}">${esc(a.title)}</a></h3>${o.sub === false ? "" : `<p class="sub">${esc(a.sub)}</p>`}</article>`,
    /* words beside a photo */
    side: (a, o = {}) => `<article class="story side ${o.cls || ""}"><div>${meta(a, o)}<h3 class="${o.size || "t-m"}"><a href="${to(a)}">${esc(a.title)}</a></h3>${o.sub === false ? "" : `<p class="sub">${esc(a.sub)}</p>`}</div><a class="cover" href="${to(a)}" tabindex="-1" aria-hidden="true">${pic(a.photo, { ratio: o.ratio || "4/3" })}</a></article>`,
    /* words only */
    text: (a, o = {}) => `<article class="story text ${o.cls || ""}">${meta(a, o)}<h3 class="${o.size || "t-s"}"><a href="${to(a)}">${esc(a.title)}</a></h3>${o.sub ? `<p class="sub">${esc(a.sub)}</p>` : ""}</article>`,
    /* one line in a ledger */
    row: (a) => `<article class="story row"><time datetime="${a.date}">${Z.date.short(a.date)}<small>${Z.date.time(a.date)}</small></time><div><h3 class="t-s"><a href="${to(a)}">${esc(a.title)}</a></h3><p class="sub">${esc(a.sub)}</p></div><p class="row-side">${status(a)}${catLink(a)}<span>${Z.publications[a.pub].name}</span></p><a class="cover" href="${to(a)}" tabindex="-1" aria-hidden="true">${pic(a.photo, { ratio: "3/2", reveal: false })}</a></article>`
  };

  const sectionHead = (title, href, label) => `<header class="sec-head">${headline(title, "h2", "t-l")}${href ? `<a class="more" href="${href}">${label}</a>` : ""}</header>`;

  const saveButton = (id, label = true) => { const on = Z.store.isSaved(id); return `<button class="tool" type="button" data-save="${id}" aria-pressed="${on}" ${label ? "" : `aria-label="${on ? "Saved" : "Save story"}"`}>${icon("save")}${label ? `<span>${on ? "Saved" : "Save story"}</span>` : ""}</button>`; };

  /* ---------- Header ---------- */
  const NAV = [...Object.keys(Z.categories).filter((id) => !Z.categories[id].quiet).map((id) => ({ id, name: Z.categories[id].name, href: () => link("category", { id }), panel: true })),
    { id: "cases", name: "Case files", href: () => link("case-files") }, { id: "classifieds", name: "Classifieds", href: () => link("classifieds") }, { id: "archive", name: "Archive", href: () => link("archive") }];

  const ticker = () => {
    const items = Z.ticker.map((t) => (t.to ? `<a href="${link("article", { id: t.to })}">${esc(t.text)}</a>` : `<span>${esc(t.text)}</span>`)).join("");
    return `<section class="ticker" aria-label="Breaking news"><strong>Breaking</strong><div class="ticker-view"><div class="ticker-run"><div>${items}</div><div aria-hidden="true">${items.replace(/<a /g, '<a tabindex="-1" ')}</div></div></div><button type="button" data-ticker aria-label="Pause headlines">${icon("pause")}</button></section>`;
  };

  const masthead = () => `<div class="mast"><div class="mast-above wrap"><div class="mast-z">${Z.logo.part("upper")}</div><p class="mast-name">Zaibatsu Underground <br>News Bulletin</p></div><div class="mast-below"><div class="wrap"><div class="mast-z">${Z.logo.part("lower")}</div><p><time data-today>${Z.date.long(Z.today())}</time></p></div></div></div>`;

  const header = (page, active) => `
    <a class="skip" href="#main">Skip to the news</a>
    ${page === "home" ? masthead() : ""}
    <header class="bar" data-page="${page}">
      <div class="wrap bar-in">
        <a class="bar-logo" href="${link("home")}" aria-label="ZUNB, front page">${Z.logo.small()}</a>
        ${page === "home" ? `<time class="bar-date" data-today>${Z.date.long(Z.today())}</time>` : ""}
        <nav class="nav" aria-label="Sections">
          ${NAV.map((n) => `<a href="${n.href()}" data-nav="${n.id}" ${n.panel ? "data-panel" : ""} ${n.id === active ? 'aria-current="page"' : ""}>${n.name}</a>`).join("")}
          <i class="nav-line" aria-hidden="true"></i>
        </nav>
        <div class="tools">
          <button type="button" data-open="search" aria-expanded="false" aria-controls="search-panel" aria-label="Search">${icon("search")}</button>
          <a href="${link("library")}" data-library aria-label="Saved stories and history">${icon("save")}<b data-saved-count></b></a>
          <button type="button" data-theme-toggle aria-label="Switch reading mode"><span class="i-light">${icon("light")}</span><span class="i-dark">${icon("dark")}</span></button>
          <button type="button" class="menu-btn" data-open="menu" aria-expanded="false" aria-controls="menu" aria-label="Menu">${icon("menu")}</button>
        </div>
      </div>
      <div class="panel" id="nav-panel" hidden></div>
      <div class="panel search-panel" id="search-panel" hidden>
        <form class="wrap" role="search" data-search-form><label for="quick-search">Search ZUNB</label><div class="search-line"><input id="quick-search" type="search" autocomplete="off" spellcheck="false" placeholder="Type anything" role="combobox" aria-expanded="true" aria-controls="quick-list" aria-autocomplete="list"><button type="submit">Search</button></div><div class="quick" id="quick-list" data-quick></div><p class="vh" data-quick-say aria-live="polite"></p></form>
      </div>
      <i class="progress" aria-hidden="true"></i>
    </header>
    ${page === "article" ? "" : ticker()}
    <div class="menu" id="menu" hidden role="dialog" aria-modal="true" aria-label="Menu">
      <button type="button" data-close-menu aria-label="Close menu">${icon("close")}</button>
      <nav aria-label="All pages"><a href="${link("home")}">Front page</a>${NAV.map((n) => `<a href="${n.href()}">${n.name}</a>`).join("")}</nav>
      <p><a href="${link("search")}">Search</a><a href="${link("library")}">Saved and history</a><a href="${link("about")}">About ZUNB</a></p>
    </div>`;

  /* ---------- Footer ---------- */
  const footer = () => `
    <footer class="foot"><div class="wrap">
      <div class="foot-top">
        <p class="foot-line">Zaibatsu Underground News Bulletin</p>
        <nav aria-label="Sections">${Object.entries(Z.categories).map(([id, c]) => `<a href="${link("category", { id })}">${c.name}</a>`).join("")}</nav>
        <nav aria-label="Records"><a href="${link("case-files")}">Case files</a>${Object.entries(Z.cases).map(([id, c]) => `<a href="${link("case", { id })}">${esc(c.title)}</a>`).join("")}<a href="${link("archive")}">Archive</a></nav>
        <nav aria-label="Publications and notices"><a href="${link("classifieds")}">Classifieds and adverts</a>${Object.entries(Z.publications).map(([id, p]) => `<a href="${link("archive", { pub: id })}">${p.name}</a>`).join("")}</nav>
        <nav aria-label="Reader"><a href="${link("search")}">Search</a><a href="${link("library")}">Saved stories</a><a href="${link("library", { tab: "history" })}">Reading history</a><a href="${link("about")}">About ZUNB</a></nav>
      </div>
      <div class="foot-mark" aria-hidden="true">${Z.logo.part("upper")}</div>
      <div class="foot-end"><p>ZUNB is a fictional newspaper. Every person, company, advert and event in it belongs to the Shimazu Universe.</p><a href="#top" data-top>Back to the top</a></div>
    </div></footer>`;

  /* Contents of the section dropdown */
  const navPanel = (id) => {
    const list = Z.inCategory(id).slice(0, 4), [a, ...rest] = list;
    return `<div class="wrap panel-in"><div><p class="t-m">${Z.categories[id].name}</p><p class="sub">${Z.categories[id].line}</p><a class="more" href="${link("category", { id })}">All ${Z.categories[id].name.toLowerCase()}</a></div><a class="panel-lead" href="${to(a)}">${pic(a.photo, { ratio: "16/9", reveal: false })}<span class="t-s">${esc(a.title)}</span></a><ul>${rest.map((b) => `<li><a class="t-s" href="${to(b)}">${esc(b.title)}</a><time>${Z.date.short(b.date)}</time></li>`).join("")}</ul></div>`;
  };

  /* An advert. "look" sets its style, "shape" its size. See ads.js. */
  const ad = (a, { link: linked = true } = {}) => {
    if (typeof a === "string") a = Z.ads.find((x) => x.id === a);
    if (!a) return "";
    const inner = `${a.photo ? pic(a.photo, { ratio: "auto", color: true }) : ""}<span class="ad-copy"><b class="ad-brand">${esc(a.brand)}</b><span class="ad-line">${esc(a.line)}</span>${a.text ? `<span class="ad-text">${esc(a.text)}</span>` : ""}${a.foot ? `<span class="ad-foot">${esc(a.foot)}</span>` : ""}</span>`;
    return `<aside class="ad ad-${a.shape} look-${a.look}" ${linked ? "" : `id="ad-${a.id}"`} aria-label="Advert, ${esc(a.brand)}"><small>Advertisement</small>${linked ? `<a href="${link("classifieds", { ad: a.id })}">${inner}</a>` : `<div>${inner}</div>`}</aside>`;
  };

  const classified = (c) => `<article class="small-ad"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><small>Box ${esc(c.box)}</small></article>`;

  /* A sideways timeline used on the homepage and in case files */
  const strip = (id) => `<div class="strip" data-strip><ol tabindex="0" aria-label="Timeline, scrolls sideways">${Z.cases[id].timeline.map((t) => `<li><time datetime="${t.date}">${Z.date.mid(t.date)}</time><h3 class="t-s">${t.article ? `<a href="${link("article", { id: t.article })}">${esc(t.title)}</a>` : esc(t.title)}</h3><p>${esc(t.text)}</p></li>`).join("")}</ol><div class="strip-nav"><button type="button" data-step="-1" aria-label="Earlier events">${icon("prev")}</button><button type="button" data-step="1" aria-label="Later events">${icon("next")}</button></div></div>`;

  /* ---------- Behaviour shared by every page ---------- */
  Z.toast = (msg) => {
    let t = $(".toast");
    if (!t) { t = Object.assign(document.createElement("div"), { className: "toast" }); t.setAttribute("role", "status"); document.body.append(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("on"), 2200);
  };

  const syncSaved = () => {
    const n = Z.store.saved().length;
    $$("[data-saved-count]").forEach((b) => (b.textContent = n || ""));
    $$("[data-save]").forEach((b) => {
      const on = Z.store.isSaved(b.dataset.save); b.setAttribute("aria-pressed", on);
      const s = $("span", b); if (s) s.textContent = on ? "Saved" : "Save story"; else b.setAttribute("aria-label", on ? "Saved" : "Save story");
    });
  };
  document.addEventListener("zunb:store", (e) => { if (e.detail === "saved") syncSaved(); });

  const setTheme = (t, remember = true) => {
    document.documentElement.dataset.theme = t;
    if (remember) Z.store.set("theme", t);
  };
  const theme = () => document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  let panelTimer;
  const closePanel = () => { const p = $("#nav-panel"); if (p) { p.hidden = true; p.dataset.id = ""; } };
  const closeSearch = () => { const p = $("#search-panel"); if (p && !p.hidden) { p.hidden = true; $('[data-open="search"]').setAttribute("aria-expanded", "false"); } };
  const openSearch = () => { closePanel(); const p = $("#search-panel"); Z.drawQuick(); p.hidden = false; $('[data-open="search"]').setAttribute("aria-expanded", "true"); $("#quick-search").focus(); };
  const closeMenu = () => { const m = $("#menu"); if (m && !m.hidden) { m.hidden = true; document.documentElement.classList.remove("locked"); const b = $('[data-open="menu"]'); b.setAttribute("aria-expanded", "false"); b.focus(); } };
  const openMenu = () => { const m = $("#menu"); m.hidden = false; document.documentElement.classList.add("locked"); $('[data-open="menu"]').setAttribute("aria-expanded", "true"); $("button", m).focus(); };

  const moveLine = (el) => {
    const nav = $(".nav"), line = $(".nav-line"); if (!nav || !line) return;
    el = el || $('[aria-current="page"]', nav);
    if (!el) { line.style.opacity = 0; return; }
    line.style.opacity = 1; line.style.width = el.offsetWidth + "px"; line.style.transform = `translateX(${el.offsetLeft}px)`;
  };

  /* Called after each page is drawn */
  const wireHeader = () => {
    syncSaved(); moveLine();
    const nav = $(".nav"), bar = $(".bar"), panel = $("#nav-panel");
    const show = (a) => {
      moveLine(a); clearTimeout(panelTimer);
      if (!("panel" in a.dataset)) return closePanel();
      closeSearch();
      if (panel.dataset.id === a.dataset.nav) return;
      panel.dataset.id = a.dataset.nav; panel.innerHTML = navPanel(a.dataset.nav); panel.hidden = false;
    };
    if (matchMedia("(hover: hover)").matches) {
      nav.addEventListener("pointerover", (e) => { const a = e.target.closest("a"); if (a) { clearTimeout(panelTimer); panelTimer = setTimeout(() => show(a), panel.hidden ? 140 : 40); moveLine(a); } });
      bar.addEventListener("pointerleave", () => { moveLine(); clearTimeout(panelTimer); panelTimer = setTimeout(closePanel, 180); });
      panel.addEventListener("pointerenter", () => clearTimeout(panelTimer));
    }
    nav.addEventListener("focusin", (e) => { const a = e.target.closest("a"); if (a && a.matches(":focus-visible")) show(a); });
    bar.addEventListener("focusout", (e) => { if (e.relatedTarget && !bar.contains(e.relatedTarget)) { closePanel(); closeSearch(); moveLine(); } });

    /* search box: ideas first, then suggestions and results while typing */
    const input = $("#quick-search"), quick = $("[data-quick]"), say = $("[data-quick-say]");
    let on = -1;
    const opts = () => $$("[data-opt]", quick);
    const choose = (i) => {
      const o = opts(); if (!o.length) return;
      on = i < -1 ? o.length - 1 : i >= o.length ? -1 : i;
      o.forEach((x, j) => x.classList.toggle("on", j === on));
      on < 0 ? input.removeAttribute("aria-activedescendant") : (input.setAttribute("aria-activedescendant", o[on].id), o[on].scrollIntoView({ block: "nearest" }));
    };
    const term = (label, href, note = "", q = "") => `<li><a data-opt href="${href}"><span>${q ? Z.mark(label, q) : esc(label)}</span>${note ? `<small>${esc(note)}</small>` : ""}</a></li>`;
    const byName = (t) => term(t, link("search", { q: t }));
    const storyRow = (x, q = "") => `<li><a data-opt href="${to(x)}"><span class="t-s">${q ? Z.mark(x.title, q) : esc(x.title)}</span><small>${Z.categories[x.cat].name}, ${Z.date.mid(x.date)}</small></a></li>`;
    const drawQuick = () => {
      const q = input.value.trim(); on = -1; input.removeAttribute("aria-activedescendant");
      if (!q) {
        const past = Z.store.get("searches", []).slice(0, 4);
        quick.innerHTML = `<div>${past.length ? `<h2>You searched for</h2><ul class="terms">${past.map(byName).join("")}</ul>` : ""}<h2>Try searching for</h2><ul class="terms">${(Z.site.searchIdeas || []).map(byName).join("")}</ul></div><div><h2>Newest stories</h2><ul>${Z.latest(4).map((x) => storyRow(x)).join("")}</ul></div>`;
        say.textContent = "";
      } else {
        const r = Z.find(q), s = Z.suggest(q), rest = r.others.filter((x) => !x.writer && !s.some((p) => p.href === x.href)).slice(0, 3), total = r.stories.length + r.others.length;
        const left = s.length ? `<h2>${r.fixed ? "Did you mean" : "Suggestions"}</h2><ul class="terms">${s.map((p) => term(p.label, p.href, p.note, r.fixed || q)).join("")}</ul>` : `<h2>Try searching for</h2><ul class="terms">${(Z.site.searchIdeas || []).slice(0, 6).map(byName).join("")}</ul>`;
        const right = total ? `<h2>${r.close ? "Closest matches" : "Results"}</h2><ul>${r.stories.slice(0, 4).map((x) => storyRow(x, q)).join("")}${rest.map((x) => `<li><a data-opt href="${x.href}"><span class="t-s">${Z.mark(x.title, q)}</span><small>${esc(x.type)}</small></a></li>`).join("")}</ul><a class="more" data-opt href="${link("search", { q })}">See all ${Z.plural(total, "result")}</a>` : `<h2>Nothing matches \"${esc(q)}\"</h2><p>These are the newest stories instead.</p><ul>${Z.latest(3).map((x) => storyRow(x)).join("")}</ul>`;
        quick.innerHTML = `<div>${left}</div><div>${right}</div>`;
        say.textContent = total ? Z.plural(total, "result") : "No results";
      }
      opts().forEach((x, i) => (x.id = "opt-" + i));
    };
    Z.drawQuick = drawQuick;
    input.addEventListener("input", drawQuick);
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); choose(on + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); choose(on - 1); }
      else if (e.key === "Enter" && on >= 0) { e.preventDefault(); opts()[on].click(); }
    });
  };

  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!e.target.closest(".bar")) { closePanel(); closeSearch(); }
    if (!t) return;
    const d = t.dataset;
    if (d.open === "search") $("#search-panel").hidden ? openSearch() : closeSearch();
    else if (d.open === "menu") openMenu();
    else if ("closeMenu" in d) closeMenu();
    else if ("themeToggle" in d) { const next = theme() === "dark" ? "light" : "dark"; Z.motion.swap(() => setTheme(next), "theme"); }
    else if (d.save) Z.toast(Z.store.toggleSaved(d.save) ? "Story saved" : "Story removed");
    else if ("top" in d) { e.preventDefault(); scrollTo({ top: 0, behavior: Z.calm() ? "auto" : "smooth" }); }
    else if (d.step) { const ol = $("ol", t.closest("[data-strip]")); ol.scrollBy({ left: d.step * (ol.firstElementChild.offsetWidth + 1) * (innerWidth > 900 ? 2 : 1), behavior: Z.calm() ? "auto" : "smooth" }); }
  });
  document.addEventListener("submit", (e) => {
    if (!e.target.matches("[data-search-form]")) return;
    e.preventDefault(); const q = $("input", e.target).value.trim(); Z.go(link("search", { q }));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closePanel(); closeSearch(); closeMenu(); }
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.target.closest("input, textarea, select")) { e.preventDefault(); openSearch(); }
    if (e.key === "Tab" && $("#menu") && !$("#menu").hidden) {
      const f = $$("a, button", $("#menu")), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  addEventListener("resize", () => moveLine());

  /* Live date: changes at midnight, and when somebody returns to the page */
  const tick = () => {
    $$("[data-today]").forEach((t) => { const s = Z.date.long(Z.today()); if (t.textContent !== s) t.textContent = s; });
    $$("[data-day-name]").forEach((t) => (t.textContent = Z.date.dayName(Z.today(Number(t.dataset.dayName)))));
  };
  setInterval(tick, 30000);
  document.addEventListener("visibilitychange", tick);

  Z.ui = { icon, pic, headline, words, status, catLink, meta, to, story, sectionHead, saveButton, ad, classified, header, footer, strip, wireHeader, setTheme, theme, closeMenu, moveLine };
})();
