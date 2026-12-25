/* Front page */
(() => {
  const Z = window.ZUNB, { esc, link, $, $$ } = Z, U = Z.ui;
  Z.pages = Z.pages || {};

  /* Weather, tonight, travel and prices. The words are in site.js. */
  const today = () => {
    const t = Z.todayPanel;
    return `<section class="today wrap" aria-label="Today in Zaibatsu">
      <div class="today-sky"><b>${esc(t.weather.now)}</b><p>${esc(t.weather.text)}</p><ul>${t.weather.next.map(([n, w], i) => `<li><span data-day-name="${i + 1}">${Z.date.dayName(Z.today(i + 1))}</span><b>${esc(n)}</b><span>${esc(w)}</span></li>`).join("")}</ul></div>
      <div><h2>Tonight</h2><ul class="lines">${t.tonight.map((x) => `<li><b>${esc(x.time)}</b><span>${esc(x.text)}</span><small>${esc(x.note)}</small></li>`).join("")}</ul></div>
      <div><h2>Getting around</h2><ul class="lines two-col">${t.travel.map(([a, b]) => `<li><span>${esc(a)}</span><small>${esc(b)}</small></li>`).join("")}</ul></div>
      <div><h2>Prices</h2><ul class="lines">${t.money.map(([a, b, c]) => `<li><span>${esc(a)}</span><b>${esc(b)}</b><small>${esc(c)}</small></li>`).join("")}</ul></div>
    </section>`;
  };

  Z.pages.home = () => {
    const S = Z.site, lead = Z.get(S.lead) || Z.articles[0], used = new Set([lead.id]);
    /* Newest stories first, and nothing twice until a section runs out. */
    const take = (list, n) => { const l = list.filter((a) => a.id !== lead.id), out = [...l.filter((a) => !used.has(a.id)), ...l.filter((a) => used.has(a.id))].slice(0, n); out.forEach((a) => used.add(a.id)); return out; };
    const cat = (id, n) => take(Z.inCategory(id), n);
    const paras = lead.body.filter((b) => typeof b === "string").slice(0, 2);
    const head = (id) => U.sectionHead(Z.categories[id].name, link("category", { id }), `More ${Z.categories[id].name.toLowerCase()}`);
    const A = S.homeAds;

    const latest = take(Z.articles, 5), [second, ...others] = latest;
    const culture = cat("culture", 2), food = cat("food", 2), city = cat("city", 4), sport = cat("sport", 2), business = cat("business", 3), politics = cat("politics", 2), crime = cat("crime", 2), opinion = cat("opinion", 2);
    const reads = S.longReads.map(Z.get).filter(Boolean);
    const cid = S.featuredCase, c = Z.cases[cid], otherCases = Object.entries(Z.cases).filter(([id]) => id !== cid);
    const recent = Z.latest(8, [lead.id]);
    const months = Z.months(), count = (m) => Z.articles.filter((a) => Z.date.key(a.date) === m).length, most = Math.max(...months.map(count));
    const lines = lead.title.length < 14 ? 2 : lead.title.length < 30 ? 3 : 4;

    const html = `
    <section class="lead wrap" aria-label="Top story">
      <div class="lead-words">
        ${U.headline(lead.title, "h1", "lead-head", `data-fit="${lines}" data-vh="${(0.54 / lines).toFixed(3)}"`).replace(/(<h1[^>]*>)([\s\S]*)(<\/h1>)/, `$1<a href="${U.to(lead)}">$2</a>$3`)}
        <div class="lead-text">
          <div>${U.meta(lead, { time: true })}<p class="lead-sub">${esc(lead.sub)}</p></div>
          <div class="lead-body">${paras.map((p) => `<p>${esc(p)}</p>`).join("")}<p><a class="more" href="${U.to(lead)}">Read the full report</a></p></div>
        </div>
      </div>
      <figure class="lead-photo"><a href="${U.to(lead)}" tabindex="-1" aria-hidden="true" data-drift>${U.pic(lead.tall ? { ...lead.photo, src: lead.tall, focus: "50% 8%" } : lead.photo, { ratio: "auto", eager: true })}</a><figcaption>${esc(lead.photo.caption)}</figcaption></figure>
    </section>

    ${today()}

    <section class="latest wrap">
      ${U.sectionHead("Latest", link("archive"), "Everything published")}
      <div class="latest-grid">
        <div class="latest-main">${U.story.side(second, { size: "t-xl", ratio: "4/5", time: true })}</div>
        <div class="latest-list">${others.map((a, i) => U.story.text(a, { time: true, sub: i < 2 })).join("")}</div>
      </div>
    </section>

    <div class="ad-gap">${U.ad(A[0])}</div>

    <div class="pair wrap">
      <section class="sec">${head("culture")}${U.story.stack(culture[0], { size: "t-l", cat: false, ratio: "16/9" })}<div class="below">${culture.slice(1).map((a) => U.story.side(a, { size: "t-m", cat: false, ratio: "3/2" })).join("")}</div></section>
      <section class="sec">${head("food")}${U.story.stack(food[0], { size: "t-l", cat: false, ratio: "1/1" })}<div class="below">${food.slice(1).map((a) => U.story.text(a, { size: "t-m", cat: false, sub: true })).join("")}</div></section>
    </div>

    <section class="inv-band">
      <div class="wrap">
        ${U.sectionHead("Worth your time", link("category", { id: "investigations" }), "Investigations")}
        <div class="inv" data-inv>
          <ul>${reads.map((a, i) => `<li><a href="${U.to(a)}" data-i="${i}" ${i ? "" : 'class="on"'}><span class="t-l">${esc(a.title)}</span><small>${Z.categories[a.cat].name}, ${esc(Z.authors[a.author].name)}</small></a></li>`).join("")}</ul>
          <div class="inv-view"><div class="inv-photos">${reads.map((a, i) => U.pic(a.photo, { ratio: "4/5", reveal: false, cls: i ? "" : "on" })).join("")}</div><p class="sub" data-inv-sub>${esc(reads[0]?.sub || "")}</p></div>
        </div>
      </div>
    </section>

    <section class="sec wrap">
      ${head("city")}
      <div class="city-grid">
        ${U.story.stack(city[0], { size: "t-l", cat: false, ratio: "3/2" })}
        <div class="ruled">${city.slice(1).map((a) => U.story.text(a, { cat: false, sub: true })).join("")}</div>
        ${U.ad(A[1])}
      </div>
    </section>

    <div class="pair flip wrap">
      <section class="sec business">${head("business")}${business.map((a, i) => (i === 1 ? U.story.stack(a, { size: "t-m", cat: false, ratio: "16/9", sub: false }) : U.story.text(a, { size: "t-m", cat: false, sub: true }))).join("")}</section>
      <section class="sec">${head("sport")}${U.story.stack(sport[0], { size: "t-l", cat: false, ratio: "3/2" })}<div class="below">${sport.slice(1).map((a) => U.story.side(a, { size: "t-m", cat: false, ratio: "3/2" })).join("")}</div></section>
    </div>

    <section class="sec opinion wrap">
      ${head("opinion")}
      <div class="op-grid">${opinion.map((a) => `<article class="op"><h3 class="t-l"><a href="${U.to(a)}">${esc(a.title)}</a></h3><p class="sub">${esc(a.sub)}</p><p class="op-by"><b>${esc(Z.authors[a.author].name)}</b>${esc(Z.authors[a.author].role)}</p></article>`).join("")}${U.ad(A[2])}</div>
    </section>

    <div class="pair even wrap">
      <section class="sec">${head("politics")}<div class="ruled">${politics.map((a) => U.story.side(a, { size: "t-m", cat: false, ratio: "1/1", sub: false })).join("")}</div></section>
      <section class="sec">${head("crime")}<div class="ruled">${crime.map((a) => U.story.side(a, { size: "t-m", cat: false, ratio: "1/1", sub: false })).join("")}</div></section>
    </div>

    <div class="ad-gap">${U.ad(A[3])}</div>

    <section class="case-band">
      <div class="wrap">
        <div class="case-top">
          <div>
            <p class="case-kind">Case files</p>
            ${U.headline(c.title, "h2", "t-xl")}
            <p class="case-line">${esc(c.line)}</p>
            <p class="case-state"><b>${esc(c.status)}</b>${esc(c.statusNote)}</p>
            <a class="button" href="${link("case", { id: cid })}">Open the case file</a>
          </div>
          <a class="case-photo" href="${link("case", { id: cid })}" tabindex="-1" aria-hidden="true" data-drift>${U.pic(c.photo, { ratio: "4/3" })}</a>
        </div>
        ${U.strip(cid)}
        ${otherCases.length ? `<p class="case-also">Also open: ${otherCases.map(([id, x]) => `<a href="${link("case", { id })}">${esc(x.title)}</a>`).join(", ")}</p>` : ""}
      </div>
    </section>

    <section class="sec wrap">
      ${U.sectionHead("Classifieds", link("classifieds"), "All classifieds")}
      <div class="class-cols">${Z.classifieds.slice(0, 11).map(U.classified).join("")}</div>
    </section>

    <div class="ad-gap">${U.ad(A[4])}</div>

    <section class="recent wrap">
      ${U.sectionHead("Recently published")}
      <div class="recent-grid">${recent.map((a) => `<article><time datetime="${a.date}">${Z.date.short(a.date)}, ${Z.date.time(a.date)}</time><h3><a href="${U.to(a)}">${esc(a.title)}</a></h3></article>`).join("")}</div>
    </section>

    ${A[5] ? `<div class="ad-gap">${U.ad(A[5])}</div>` : ""}

    <section class="arch-band">
      <div class="wrap arch">
        <div>${U.headline("The archive", "h2", "t-xl")}<p>${Z.plural(Z.articles.length, "story", "stories")} since ${Z.date.month(months[months.length - 1])}. Browse by date, section or publication.</p><a class="button" href="${link("archive")}">Open the archive</a></div>
        <ul>${months.map((m) => `<li><a href="${link("archive", { month: m })}"><span class="t-m">${Z.date.month(m)}</span><i style="--n:${count(m) / most}"></i><small>${Z.plural(count(m), "story", "stories")}</small></a></li>`).join("")}</ul>
      </div>
    </section>`;

    return {
      title: "ZUNB: Zaibatsu Underground News Bulletin", html,
      init(main) {
        const box = $("[data-inv]", main), links = $$("a[data-i]", box), pics = $$(".inv-photos .pic", box), sub = $("[data-inv-sub]", box);
        const pick = (a) => {
          if (a.classList.contains("on")) return;
          const i = Number(a.dataset.i);
          links.forEach((l) => l.classList.toggle("on", l === a));
          pics.forEach((p, j) => { p.classList.toggle("was", p.classList.contains("on") && j !== i); p.classList.toggle("on", j === i); });
          sub.textContent = reads[i].sub;
        };
        box.addEventListener("pointerover", (e) => { const a = e.target.closest("a[data-i]"); if (a) pick(a); });
        box.addEventListener("focusin", (e) => { const a = e.target.closest("a[data-i]"); if (a) pick(a); });
      }
    };
  };
})();
