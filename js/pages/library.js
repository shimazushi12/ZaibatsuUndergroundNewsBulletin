/* Saved stories and reading history. Kept in this browser. */
(() => {
  const Z = window.ZUNB, { esc, link, $, $$ } = Z, U = Z.ui;
  const ago = (ms) => { const m = Math.round((Date.now() - ms) / 6e4); return m < 1 ? "just now" : m < 60 ? Z.plural(m, "minute") + " ago" : m < 1440 ? Z.plural(Math.round(m / 60), "hour") + " ago" : Z.plural(Math.round(m / 1440), "day") + " ago"; };

  Z.pages.library = (p) => {
    const st = { tab: p.tab === "history" ? "history" : "saved", sure: false };
    const rows = () => {
      const saved = st.tab === "saved", list = saved ? Z.store.saved() : Z.store.history();
      if (!list.length) return `<div class="empty"><p>${saved ? "You have not saved any stories. Use \"Save story\" on any article and it will be kept here." : "Stories you open will be listed here, with how far you read."}</p><a class="button" href="${link("home")}">Go to the front page</a></div>`;
      return `<div class="lib-tools"><p>${Z.plural(list.length, "story", "stories")}, kept in this browser only</p>${st.sure ? `<p>${saved ? "Remove every saved story?" : "Clear your whole history?"} <button type="button" class="more" data-yes>${saved ? "Remove all" : "Clear history"}</button> <button type="button" class="more" data-no>Keep</button></p>` : `<button type="button" class="more" data-ask>${saved ? "Remove all" : "Clear history"}</button>`}</div>
      ${list.map((x) => { const a = Z.get(x.id); return `<article class="hit"><a class="cover" href="${U.to(a)}" tabindex="-1" aria-hidden="true">${U.pic(a.photo, { ratio: "3/2", reveal: false })}</a><div>${U.meta(a, { by: true })}<h2 class="t-m"><a href="${U.to(a)}">${esc(a.title)}</a></h2>${saved ? `<p>${esc(a.sub)}</p>` : `<div class="read"><i style="--n:${x.progress / 100}"></i><span>${x.progress >= 95 ? "Finished" : x.progress ? x.progress + "% read" : "Opened"}, ${ago(x.at)}</span></div>`}</div><button type="button" class="more" data-drop="${a.id}" aria-label="Remove ${esc(a.title)}">Remove</button></article>`; }).join("")}`;
    };
    return {
      title: "Saved and history | ZUNB", active: "library",
      html: `<header class="page-top wrap">${U.headline("Your reading", "h1", "t-xxl")}</header><div class="tabs wrap"><div role="tablist" aria-label="Your reading"><button type="button" role="tab" data-tab="saved" aria-selected="${st.tab === "saved"}">Saved stories</button><button type="button" role="tab" data-tab="history" aria-selected="${st.tab === "history"}">Reading history</button><i class="tab-line" aria-hidden="true"></i></div></div><div class="hits wrap swap-area" data-lib role="tabpanel">${rows()}</div>`,
      init(main) {
        const tabs = $$("[data-tab]", main), line = $(".tab-line", main);
        const mark = () => { const t = tabs.find((x) => x.dataset.tab === st.tab); tabs.forEach((x) => x.setAttribute("aria-selected", x === t)); line.style.width = t.offsetWidth + "px"; line.style.transform = `translateX(${t.offsetLeft}px)`; };
        const draw = () => Z.motion.swap(() => { $("[data-lib]", main).innerHTML = rows(); });
        mark(); document.fonts?.ready.then(mark);
        main.addEventListener("click", (e) => {
          const t = e.target.closest("button"); if (!t) return; const d = t.dataset;
          if (d.tab) { st.tab = d.tab; st.sure = false; mark(); Z.setUrl("library", { tab: d.tab === "history" ? "history" : "" }); draw(); }
          else if ("ask" in d) { st.sure = true; draw(); } else if ("no" in d) { st.sure = false; draw(); }
          else if ("yes" in d) { Z.store.clear(st.tab === "saved" ? "saved" : "history"); st.sure = false; draw(); }
          else if (d.drop) { st.tab === "saved" ? Z.store.toggleSaved(d.drop) : Z.store.forget(d.drop); draw(); }
        });
      }
    };
  };

  /* Classifieds, and every advert in the paper */
  Z.pages.classifieds = (p) => {
    const st = { group: Z.classifiedGroups[p.group] ? p.group : "" };
    const list = () => Z.classifieds.filter((c) => !st.group || c.group === st.group);
    const ads = () => (st.group ? `<div class="class-cols">${list().map(U.classified).join("")}</div>` : Object.entries(Z.classifiedGroups).map(([g, n]) => { const l = Z.classifieds.filter((c) => c.group === g); return l.length ? `<section class="class-row"><h2 class="t-l">${n}</h2><div class="class-cols">${l.map(U.classified).join("")}</div></section>` : ""; }).join(""));
    const chips = () => `<div class="chips" role="group" aria-label="Kind of notice"><button type="button" data-group="" aria-pressed="${!st.group}">Everything <small>${Z.classifieds.length}</small></button>${Object.entries(Z.classifiedGroups).map(([g, n]) => `<button type="button" data-group="${g}" aria-pressed="${st.group === g}">${n} <small>${Z.classifieds.filter((c) => c.group === g).length}</small></button>`).join("")}</div>`;
    const blocks = Z.ads.filter((a) => a.shape === "block"), bands = Z.ads.filter((a) => a.shape === "band");
    return {
      title: "Classifieds | ZUNB", active: "classifieds",
      html: `<header class="page-top wrap">${U.headline("Classifieds", "h1", "t-xxl")}<p class="page-line">Jobs, rooms, things for sale and lost property.</p></header>
      <div class="filters wrap" data-chips>${chips()}</div><div class="wrap swap-area" data-classifieds>${ads()}</div>
      <section class="wrap case-part" id="adverts">${U.sectionHead("Adverts in ZUNB")}<div class="ad-wall">${blocks.map((a) => U.ad(a, { link: false })).join("")}</div>${bands.map((a) => U.ad(a, { link: false })).join("")}</section>
      <section class="wrap case-part place-ad"><h2 class="t-l">Place an advert</h2><div><p>Any shop, club, company or person in Zaibatsu can advertise in ZUNB. Send the editor four things:</p><ul><li>The name of whoever is advertising.</li><li>A short headline.</li><li>What you are selling, where it is and what it costs.</li><li>A picture, if you have one. Wide pictures work best.</li></ul></div></section>`,
      init(main) {
        main.addEventListener("click", (e) => { const t = e.target.closest("[data-group]"); if (!t) return; st.group = t.dataset.group; Z.setUrl("classifieds", { group: st.group }); Z.motion.swap(() => { $("[data-chips]", main).innerHTML = chips(); $("[data-classifieds]", main).innerHTML = ads(); $(`[data-group="${st.group}"]`, main).focus({ preventScroll: true }); }); });
        const el = p.ad && document.getElementById("ad-" + p.ad);
        if (el) setTimeout(() => el.scrollIntoView({ block: "center" }), 60);
      }
    };
  };

  Z.pages.about = () => ({
    title: "About ZUNB", active: "about",
    html: `<header class="page-top wrap">${U.headline("About ZUNB", "h1", "t-xxl")}<p class="page-line">The Zaibatsu Underground News Bulletin is the newspaper of Zaibatsu City. We cover local news, food, culture, sport, business, politics and crime.</p></header>
    <div class="about wrap">
      <section><h2 class="t-l">Publications</h2><dl>${Object.entries(Z.publications).map(([id, x]) => `<div><dt><a href="${link("archive", { pub: id })}">${x.name}</a></dt><dd>${x.line}. ${Z.plural(Z.articles.filter((a) => a.pub === id).length, "story", "stories")} in the archive.</dd></div>`).join("")}</dl></section>
      <section><h2 class="t-l">Newsroom</h2><dl>${Object.values(Z.authors).filter((a) => a.name !== "Our readers").map((a) => `<div><dt><a href="${link("search", { q: a.name })}">${esc(a.name)}</a></dt><dd>${esc(a.role)}</dd></div>`).join("")}</dl></section>
      <section><h2 class="t-l">Reading ZUNB</h2><dl><div><dt>Search from anywhere</dt><dd>Press / on a keyboard, or use the search button at the top. It covers stories, adverts, classifieds, case files and writers.</dd></div><div><dt>Light and dark</dt><dd>The button at the top changes the reading mode. Your choice is remembered.</dd></div><div><dt>Saved stories and history</dt><dd>Both stay in your browser and are never sent anywhere. You can clear them in <a href="${link("library")}">your reading</a>.</dd></div></dl></section>
      <section><h2 class="t-l">A work of fiction</h2><p>ZUNB is part of the Shimazu Universe, a work of fiction. Its people, companies, adverts, cases and events are invented.</p></section>
    </div>`
  });
})();
