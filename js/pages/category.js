/* Section pages: politics, crime, business, public affairs, investigations */
(() => {
  const Z = window.ZUNB, { esc, link, $, $$ } = Z, U = Z.ui;

  Z.pages.category = (params) => {
    const start = Z.categories[params.id] ? params.id : "politics";
    const state = { id: start, kind: "", sort: "newest" };

    const lead = (list) => {
      const [a, b, c, ...rest] = list;
      if (!a) return `<p class="empty">No stories of this kind in the section yet. Choose \"All\" to see the rest.</p>`;
      return `<div class="cat-lead">${U.story.side(a, { size: "t-xl", cat: false, by: true, ratio: "5/4" })}</div>
        ${b ? `<div class="cat-two">${U.story.stack(b, { size: "t-l", cat: false, ratio: "16/9" })}${c ? U.story.stack(c, { size: "t-m", cat: false, ratio: "4/3" }) : ""}</div>` : ""}
        ${U.ad(Z.adFor(state.id, "band"))}${rest.length ? `<div class="ledger">${rest.map(U.story.row).join("")}</div>` : ""}`;
    };
    const list = () => { const l = Z.inCategory(state.id).filter((a) => !state.kind || (a.kind || "news") === state.kind); return state.sort === "oldest" ? [...l].reverse() : l; };
    const kinds = () => { const k = [...new Set(Z.inCategory(state.id).map((a) => a.kind || "news"))]; return k.length < 2 ? "" : `<div class="chips" role="group" aria-label="Kind of story"><button type="button" data-kind="" aria-pressed="${!state.kind}">All</button>${k.map((x) => `<button type="button" data-kind="${x}" aria-pressed="${state.kind === x}">${Z.kinds[x]}</button>`).join("")}</div>`; };
    const inner = () => `
      <header class="page-top wrap">${U.headline(Z.categories[state.id].name, "h1", "t-xxl")}<p class="page-line">${Z.categories[state.id].line}</p></header>
      <div class="filters wrap">${kinds()}<label class="pick">Order<select data-sort><option value="newest" ${state.sort === "newest" ? "selected" : ""}>Newest first</option><option value="oldest" ${state.sort === "oldest" ? "selected" : ""}>Oldest first</option></select></label></div>
      <div class="cat-list wrap" data-list>${lead(list())}</div>`;

    return {
      title: `${Z.categories[start].name} | ZUNB`, active: start,
      html: `<div class="tabs wrap"><div role="tablist" aria-label="Sections">${Object.entries(Z.categories).map(([id, c]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${id === start}" tabindex="${id === start ? 0 : -1}" aria-controls="section">${c.name}</button>`).join("")}<i class="tab-line" aria-hidden="true"></i></div></div><div id="section" role="tabpanel" class="swap-area">${inner()}</div>`,
      init(main) {
        const area = $("#section", main), tabs = $$("[data-tab]", main), line = $(".tab-line", main);
        const mark = () => { const t = tabs.find((x) => x.dataset.tab === state.id); line.style.width = t.offsetWidth + "px"; line.style.transform = `translateX(${t.offsetLeft}px)`; };
        mark(); document.fonts?.ready.then(mark); addEventListener("resize", () => line.isConnected && mark());
        const draw = () => { area.innerHTML = inner(); Z.motion.scan(area); };
        const go = (id) => {
          if (id === state.id) return;
          Object.assign(state, { id, kind: "" });
          tabs.forEach((t) => { const on = t.dataset.tab === id; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; if (on) t.scrollIntoView({ block: "nearest", inline: "center" }); });
          mark(); Z.setUrl("category", { id }, `${Z.categories[id].name} | ZUNB`);
          $$(".nav a").forEach((n) => (n.dataset.nav === id ? n.setAttribute("aria-current", "page") : n.removeAttribute("aria-current"))); U.moveLine();
          Z.motion.swap(draw);
        };
        main.addEventListener("click", (e) => {
          const t = e.target.closest("[data-tab], [data-kind]"); if (!t) return;
          if (t.dataset.tab) return go(t.dataset.tab);
          state.kind = t.dataset.kind; Z.motion.swap(() => { draw(); $(`[data-kind="${state.kind}"]`, area)?.focus({ preventScroll: true }); });
        });
        main.addEventListener("keydown", (e) => {
          const i = tabs.indexOf(e.target), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (i < 0 || !d) return;
          e.preventDefault(); const t = tabs[(i + d + tabs.length) % tabs.length]; t.focus(); go(t.dataset.tab);
        });
        main.addEventListener("change", (e) => { if ("sort" in e.target.dataset) { state.sort = e.target.value; Z.motion.swap(draw); } });
      }
    };
  };
})();
