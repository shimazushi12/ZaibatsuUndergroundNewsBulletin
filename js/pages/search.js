/* Search page */
(() => {
  const Z = window.ZUNB, { esc, link, $, $$ } = Z, U = Z.ui;

  Z.pages.search = (p) => {
    const st = { q: (p.q || "").trim(), cat: Z.categories[p.cat] ? p.cat : "", sort: "best" };
    const tryList = (title, l) => (l.length ? `<section class="tries"><h2 class="t-m">${title}</h2><p>${l.map((t) => `<button type="button" data-try="${esc(t)}">${esc(t)}</button>`).join("")}</p></section>` : "");
    const ideas = () => tryList("Try searching for", Z.site.searchIdeas || []);
    const story = (a, i, q) => `<article class="hit"><a class="cover" href="${U.to(a)}" tabindex="-1" aria-hidden="true">${U.pic(a.photo, { ratio: "3/2", reveal: false })}</a><div>${U.meta(a, { by: true })}<h2 class="${i ? "t-m" : "t-l"}"><a href="${U.to(a)}">${q ? Z.mark(a.title, q) : esc(a.title)}</a></h2><p>${q ? Z.mark(Z.snippet(a, q), q) : esc(a.sub)}</p></div></article>`;

    const results = () => {
      if (!st.q) return `${tryList("You searched for", Z.store.get("searches", []))}${ideas()}<section class="tries"><h2 class="t-m">Newest stories</h2></section>${Z.latest(4).map((a) => story(a, 1)).join("")}`;
      const r = Z.find(st.q), l = Z.search(st.q, st), more = st.cat ? [] : r.others;
      if (!l.length && !more.length) return st.cat
        ? `<div class="empty"><p>Nothing in ${Z.categories[st.cat].name.toLowerCase()} matches \"${esc(st.q)}\".</p><button type="button" class="button" data-cat="">Search everything</button></div>`
        : `<div class="empty"><p>Nothing in ZUNB matches \"${esc(st.q)}\" yet.</p></div>${ideas()}<section class="tries"><h2 class="t-m">Newest stories</h2></section>${Z.latest(3).map((a) => story(a, 1)).join("")}`;
      const note = r.fixed ? `Showing results for <b>${esc(r.fixed)}</b>.` : r.close ? "Nothing has all of those words. These are the closest matches." : "";
      return `${note ? `<p class="note">${note}</p>` : ""}${l.map((a, i) => story(a, i, st.q)).join("")}${more.length ? `<section class="also"><h2 class="t-l">${l.length ? "Also in ZUNB" : "In ZUNB"}</h2><ul>${more.map((x) => `<li><a href="${x.href}"><small>${esc(x.type)}</small><div><h3 class="t-s">${Z.mark(x.title, st.q)}</h3><p class="sub">${Z.mark(x.text, st.q)}</p></div></a></li>`).join("")}</ul></section>` : ""}`;
    };
    const suggestions = () => { const l = st.q ? Z.suggest(st.q, 5).filter((p) => Z.fold(p.label) !== Z.fold(st.q)) : []; return l.length ? `<span>Suggestions</span>${l.map((p) => (p.href.includes("search.html") ? `<button type="button" data-try="${esc(p.label)}">${esc(p.label)}</button>` : `<a href="${p.href}">${esc(p.label)}</a>`)).join("")}` : ""; };
    const bar = () => {
      if (!st.q) return "";
      const all = Z.search(st.q), n = (c) => all.filter((a) => (c === "investigations" ? Z.isInvestigation(a) : a.cat === c)).length, total = Z.search(st.q, st).length + (st.cat ? 0 : Z.find(st.q).others.length);
      if (!total && !st.cat) return "";
      return `<p class="count" aria-live="polite">${Z.plural(total, "result")}</p>${all.length ? `<div class="chips" role="group" aria-label="Section"><button type="button" data-cat="" aria-pressed="${!st.cat}">All</button>${Object.entries(Z.categories).filter(([c]) => n(c) || c === st.cat).map(([c, x]) => `<button type="button" data-cat="${c}" aria-pressed="${st.cat === c}">${x.name} <small>${n(c)}</small></button>`).join("")}</div><label class="pick">Order<select data-sort>${[["best", "Best match"], ["newest", "Newest first"], ["oldest", "Oldest first"]].map(([v, t]) => `<option value="${v}" ${v === st.sort ? "selected" : ""}>${t}</option>`).join("")}</select></label>` : ""}`;
    };

    return {
      title: `${st.q ? `\"${st.q}\"` : "Search"} | ZUNB`, active: "search",
      html: `<section class="page-top wrap search-top"><h1 class="vh">Search</h1><form role="search" data-page-search><label class="vh" for="q">Search titles and stories</label><input id="q" type="search" value="${esc(st.q)}" placeholder="Search" autocomplete="off" spellcheck="false"><button type="button" class="x" data-clear aria-label="Clear search" ${st.q ? "" : "hidden"}>${U.icon("close")}</button></form><div class="sugg" data-sugg>${suggestions()}</div></section><div class="filters wrap" data-bar>${bar()}</div><div class="hits wrap swap-area" data-hits>${results()}</div>`,
      init(main) {
        const input = $("#q", main); let timer;
        const draw = (soft) => {
          const change = () => { $("[data-sugg]", main).innerHTML = suggestions(); $("[data-bar]", main).innerHTML = bar(); $("[data-hits]", main).innerHTML = results(); $("[data-clear]", main).hidden = !input.value; };
          Z.setUrl("search", { q: st.q, cat: st.cat }, `${st.q ? `\"${st.q}\"` : "Search"} | ZUNB`);
          soft ? change() : Z.motion.swap(change);
        };
        const remember = () => { if (st.q.length > 2 && !Z.find(st.q).close && Z.find(st.q).stories.length + Z.find(st.q).others.length) Z.store.set("searches", [st.q, ...Z.store.get("searches", []).filter((s) => Z.fold(s) !== Z.fold(st.q))].slice(0, 6)); };
        if (matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true });
        input.setSelectionRange(input.value.length, input.value.length); remember();
        input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(() => { st.q = input.value.trim(); draw(true); }, 120); });
        input.addEventListener("change", remember);
        main.addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(timer); st.q = input.value.trim(); remember(); draw(true); });
        main.addEventListener("change", (e) => { if ("sort" in e.target.dataset) { st.sort = e.target.value; draw(); } });
        main.addEventListener("click", (e) => {
          const t = e.target.closest("[data-cat], [data-try], [data-clear]"); if (!t) return;
          if ("cat" in t.dataset) { st.cat = t.dataset.cat; return draw(); }
          input.value = t.dataset.try || ""; st.q = input.value; st.cat = ""; input.focus(); remember(); draw();
        });
      }
    };
  };
})();
