/* Case files: the index, and one page for each case */
(() => {
  const Z = window.ZUNB, { esc, link, $, $$ } = Z, U = Z.ui;
  const TYPES = { court: "In court", police: "Police", city: "In the city" };

  Z.pages["case-files"] = () => ({
    title: "Case files | ZUNB", active: "cases",
    html: `<header class="page-top wrap">${U.headline("Case files", "h1", "t-xxl")}<p class="page-line">Everything we have published on the city’s major cases, in one place and in order.</p></header>
    <div class="files wrap">${Object.entries(Z.cases).map(([id, c]) => `<article class="file"><a class="cover" href="${link("case", { id })}" tabindex="-1" aria-hidden="true">${U.pic(c.photo, { ratio: "16/9" })}</a><div><h2 class="t-xl"><a href="${link("case", { id })}">${esc(c.title)}</a></h2><p class="page-line">${esc(c.line)}</p><dl><div><dt>Status</dt><dd>${esc(c.status)}</dd></div><div><dt>First report</dt><dd>${Z.date.mid(c.timeline[0].date)}</dd></div><div><dt>In the file</dt><dd>${Z.plural(Z.inCase(id).length, "story", "stories")}${c.documents.length ? `, ${Z.plural(c.documents.length, "document")}` : ""}</dd></div></dl></div></article>`).join("")}</div>`
  });

  Z.pages.case = ({ id }) => {
    const c = Z.cases[id];
    if (!c) return Z.pages.missing("No such case file", "Choose one from the case files page.");
    const list = Z.inCase(id), court = list.filter((a) => a.pub === "court"), reports = list.filter(Z.isInvestigation), rest = list.filter((a) => !court.includes(a) && !reports.includes(a));
    const st = { type: "", order: "oldest" }, types = [...new Set(c.timeline.map((t) => t.type))];
    const line = () => { let l = c.timeline.filter((t) => !st.type || t.type === st.type); if (st.order === "newest") l = [...l].reverse(); return l.map((t) => { const a = t.article && Z.get(t.article); return `<li data-type="${t.type}"><div class="tl-date"><time datetime="${t.date}">${Z.date.mid(t.date)}</time><span>${TYPES[t.type]}</span></div><div class="tl-text"><h3 class="t-m">${esc(t.title)}</h3><p>${esc(t.text)}</p>${a ? `<a class="more" href="${U.to(a)}">Read: ${esc(a.title)}</a>` : ""}</div></li>`; }).join(""); };
    const parts = [["timeline", "Timeline"], c.people.length && ["people", "People"], court.length && ["court", "Court developments"], reports.length && ["reports", "Investigations"], c.documents.length && ["documents", "Documents"], rest.length && ["coverage", "All other coverage"]].filter(Boolean);

    return {
      title: `${c.title} | ZUNB case files`, active: "cases", description: c.line,
      html: `
      <header class="case-head"><div class="wrap"><div>${U.headline(c.title, "h1", "case-title", 'data-fit="2" data-max="210"')}<p class="case-line">${esc(c.line)}</p><p class="case-state"><b>${esc(c.status)}</b>${esc(c.statusNote)}</p></div><div class="case-photo" data-drift>${U.pic(c.photo, { ratio: "4/5", eager: true })}</div></div></header>
      <nav class="case-nav" aria-label="In this file"><div class="wrap">${parts.map(([k, n]) => `<a href="#${k}" data-jump="${k}">${n}</a>`).join("")}</div></nav>
      <section class="case-sum wrap">${c.summary.map((s) => `<p>${esc(s)}</p>`).join("")}${c.related ? `<p class="case-next">${esc(c.related.label)}: <a class="more" href="${link("case", { id: c.related.id })}">${esc(Z.cases[c.related.id].title)}</a></p>` : ""}</section>
      <section class="wrap case-part" id="timeline"><header class="sec-head">${U.headline("Timeline", "h2", "t-l")}<div class="tl-tools">${types.length > 1 ? `<div class="chips" role="group" aria-label="Show"><button type="button" data-type="" aria-pressed="true">Everything</button>${types.map((t) => `<button type="button" data-type="${t}" aria-pressed="false">${TYPES[t]}</button>`).join("")}</div>` : ""}<button type="button" class="more" data-order>Newest first</button></div></header><ol class="tl swap-area" data-tl>${line()}</ol></section>
      ${c.people.length ? `<section class="wrap case-part" id="people">${U.sectionHead("People")}<ul class="people">${c.people.map((p) => `<li>${U.pic({ src: p.photo, alt: p.name, focus: p.focus }, { ratio: "4/5" })}<h3 class="t-s">${esc(p.name)}</h3><p class="role">${esc(p.role)}</p><p>${esc(p.text)}</p></li>`).join("")}</ul></section>` : ""}
      ${court.length ? `<section class="wrap case-part" id="court">${U.sectionHead("Court developments")}<div class="ledger">${court.map(U.story.row).join("")}</div></section>` : ""}
      ${reports.length ? `<section class="wrap case-part" id="reports">${U.sectionHead("Investigations")}<div class="reports">${reports.map((a, i) => (i ? U.story.stack(a, { size: "t-m", cat: false, ratio: "4/3" }) : U.story.stack(a, { size: "t-l", cat: false, ratio: "16/9" }))).join("")}</div></section>` : ""}
      ${c.documents.length ? `<section class="wrap case-part" id="documents">${U.sectionHead("Documents")}<div class="docs">${c.documents.map((d) => `<details><summary><span class="t-m">${esc(d.title)}</span><small>${esc(d.type)}, ${Z.date.mid(d.date)}</small></summary><div>${d.text.map((t) => `<p>${esc(t)}</p>`).join("")}</div></details>`).join("")}</div></section>` : ""}
      ${rest.length ? `<section class="wrap case-part" id="coverage">${U.sectionHead("All other coverage")}<div class="ledger">${rest.map(U.story.row).join("")}</div></section>` : ""}`,
      init(main) {
        const draw = () => { $("[data-tl]", main).innerHTML = line(); $$("[data-type][aria-pressed]", main).forEach((b) => b.setAttribute("aria-pressed", b.dataset.type === st.type)); $("[data-order]", main).textContent = st.order === "oldest" ? "Newest first" : "Oldest first"; };
        main.addEventListener("click", (e) => {
          const t = e.target.closest("button, [data-jump]"); if (!t) return;
          if (t.dataset.jump) { e.preventDefault(); const el = document.getElementById(t.dataset.jump); el.scrollIntoView({ behavior: Z.calm() ? "auto" : "smooth" }); el.tabIndex = -1; el.focus({ preventScroll: true }); }
          else if ("order" in t.dataset) { st.order = st.order === "oldest" ? "newest" : "oldest"; Z.motion.swap(draw); }
          else if ("type" in t.dataset) { st.type = t.dataset.type; Z.motion.swap(draw); }
        });
        const io = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) $$("[data-jump]", main).forEach((a) => (a.dataset.jump === x.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"))); }), { rootMargin: "-20% 0px -70% 0px" });
        $$(".case-part", main).forEach((s) => io.observe(s));
      }
    };
  };
})();
