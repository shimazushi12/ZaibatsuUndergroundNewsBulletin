/* Archive: every story by date, section and publication */
(() => {
  const Z = window.ZUNB, { esc, link, $, $$ } = Z, U = Z.ui;

  Z.pages.archive = (p) => {
    const months = Z.months();
    const st = { month: months.includes(p.month) ? p.month : "", day: p.day || "", cat: Z.categories[p.cat] ? p.cat : "", pub: Z.publications[p.pub] ? p.pub : "", order: p.order === "oldest" ? "oldest" : "newest" };
    if (st.day && !st.month) st.month = st.day.slice(0, 7);

    const base = () => Z.articles.filter((a) => (!st.cat || (st.cat === "investigations" ? Z.isInvestigation(a) : a.cat === st.cat)) && (!st.pub || a.pub === st.pub));
    const list = () => { const l = base().filter((a) => (!st.month || Z.date.key(a.date) === st.month) && (!st.day || Z.date.day(a.date) === st.day)); return st.order === "oldest" ? l.reverse() : l; };

    /* A month as a grid of days. Days with stories can be chosen. */
    const calendar = () => {
      const key = st.month || months[0], [y, m] = key.split("-").map(Number), first = (new Date(y, m - 1, 1).getDay() + 6) % 7, n = new Date(y, m, 0).getDate(), pool = base(), i = months.indexOf(key);
      const cells = Array.from({ length: n }, (_, d) => {
        const day = `${key}-${String(d + 1).padStart(2, "0")}`, c = pool.filter((a) => Z.date.day(a.date) === day).length;
        return c ? `<button type="button" data-day="${day}" aria-pressed="${st.day === day}" aria-label="${Z.date.mid(day)}, ${Z.plural(c, "story", "stories")}">${d + 1}</button>` : `<span>${d + 1}</span>`;
      }).join("");
      return `<div class="cal"><div class="cal-top"><button type="button" data-month="${months[i + 1] || ""}" ${months[i + 1] ? "" : "disabled"} aria-label="Earlier month">${U.icon("prev")}</button><b class="t-m">${Z.date.month(key)}</b><button type="button" data-month="${months[i - 1] || ""}" ${months[i - 1] ? "" : "disabled"} aria-label="Later month">${U.icon("next")}</button></div><div class="cal-days" aria-hidden="true">${["M", "T", "W", "T", "F", "S", "S"].map((d) => `<span>${d}</span>`).join("")}</div><div class="cal-grid" style="--first:${first + 1}">${cells}</div></div>`;
    };

    const opt = (v, t, cur) => `<option value="${v}" ${v === cur ? "selected" : ""}>${t}</option>`;
    const filters = () => `
      ${calendar()}
      <label class="pick">Month<select data-f="month">${opt("", "Every month", st.month)}${months.map((m) => opt(m, Z.date.month(m), st.month)).join("")}</select></label>
      <label class="pick">Section<select data-f="cat">${opt("", "Every section", st.cat)}${Object.entries(Z.categories).map(([k, c]) => opt(k, c.name, st.cat)).join("")}</select></label>
      <label class="pick">Publication<select data-f="pub">${opt("", "Every publication", st.pub)}${Object.entries(Z.publications).map(([k, c]) => opt(k, c.name, st.pub)).join("")}</select></label>
      <label class="pick">Order<select data-f="order">${opt("newest", "Newest first", st.order)}${opt("oldest", "Oldest first", st.order)}</select></label>
      <button type="button" class="button plain" data-reset ${st.month || st.cat || st.pub || st.order === "oldest" ? "" : "disabled"}>Clear filters</button>`;

    const results = () => {
      const l = list();
      if (!l.length) return `<p class="empty">Nothing was published that matches all of these filters. Clear one to see more.</p>`;
      const groups = []; l.forEach((a) => { const k = Z.date.key(a.date); if (groups[groups.length - 1]?.k !== k) groups.push({ k, l: [] }); groups[groups.length - 1].l.push(a); });
      return groups.map((g) => `<section><h2 class="t-l">${st.month ? Z.date.monthName(g.k) : `<a href="${link("archive", { month: g.k })}">${Z.date.month(g.k)}</a>`}</h2><div class="ledger">${g.l.map(U.story.row).join("")}</div></section>`).join("");
    };
    const title = () => (st.day ? Z.date.mid(st.day) : st.month ? Z.date.month(st.month) : "Archive");
    const count = () => { const n = list().length; return `${Z.plural(n, "story", "stories")}${st.cat ? " in " + Z.categories[st.cat].name.toLowerCase() : ""}${st.pub ? " from " + Z.publications[st.pub].name : ""}`; };

    return {
      title: `${title()} | ZUNB archive`, active: "archive",
      html: `<header class="page-top wrap" data-title>${U.headline(title(), "h1", "t-xxl")}<p class="page-line" aria-live="polite">${count()}</p></header><div class="arch-page wrap"><form class="arch-side" data-filters onsubmit="return false">${filters()}</form><div class="swap-area" data-results>${results()}</div></div>`,
      init(main) {
        const draw = (focus) => {
          Z.setUrl("archive", { month: st.day ? "" : st.month, day: st.day, cat: st.cat, pub: st.pub, order: st.order === "oldest" ? "oldest" : "" }, `${title()} | ZUNB archive`);
          Z.motion.swap(() => {
            $("[data-title]", main).innerHTML = `${U.headline(title(), "h1", "t-xxl")}<p class="page-line" aria-live="polite">${count()}</p>`;
            $("[data-filters]", main).innerHTML = filters(); $("[data-results]", main).innerHTML = results(); Z.motion.scan(main);
            if (focus) $(focus, main)?.focus({ preventScroll: true });
          });
        };
        main.addEventListener("change", (e) => { const f = e.target.dataset.f; if (!f) return; st[f] = e.target.value; if (f === "month") st.day = ""; draw(`[data-f="${f}"]`); });
        main.addEventListener("click", (e) => {
          const t = e.target.closest("[data-day], [data-month], [data-reset]"); if (!t) return;
          if (t.dataset.day) { const d = t.dataset.day; st.day = st.day === d ? "" : d; st.month = d.slice(0, 7); return draw(`[data-day="${d}"]`); }
          if (t.dataset.month) { st.month = t.dataset.month; st.day = ""; return draw(`[aria-label="${t.getAttribute("aria-label")}"]`); }
          if ("reset" in t.dataset) { Object.assign(st, { month: "", day: "", cat: "", pub: "", order: "newest" }); draw('[data-f="month"]'); }
        });
      }
    };
  };
})();
