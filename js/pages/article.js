/* Article page */
(() => {
  const Z = window.ZUNB, { esc, link, $, $$ } = Z, U = Z.ui;

  /* Turns body blocks into typeset copy. Runs of paragraphs share columns. */
  const body = (a) => {
    let out = "", run = [], shot = 0;
    const photos = [a.photo];
    const flush = () => { if (run.length) out += `<div class="cols">${run.join("")}</div>`; run = []; };
    const zoom = (p) => { photos.push(p); return `<button type="button" class="zoom" data-zoom="${photos.length - 1}" aria-label="View photograph larger">`; };
    a.body.forEach((b) => {
      if (typeof b === "string") run.push(`<p>${esc(b)}</p>`);
      else if (b.h) { flush(); out += `<h2 class="t-m">${esc(b.h)}</h2>`; }
      else if (b.quote) { flush(); out += `<blockquote><p>${esc(b.quote)}</p>${b.by ? `<cite>${esc(b.by)}</cite>` : ""}</blockquote>`; }
      else if (b.facts) { flush(); out += `<aside class="facts"><h2 class="t-m">${esc(b.facts)}</h2><ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></aside>`; }
      else if (b.photo) { flush(); const p = { src: b.photo, alt: b.alt, caption: b.caption, focus: b.focus, color: a.color }; out += `<figure class="${shot++ % 2 ? "inset" : "bleed"}">${zoom(p)}${U.pic(p, { ratio: "12/5" })}</button><figcaption>${esc(b.caption || "")}</figcaption></figure>`; }
      else if (b.gallery) { flush(); out += `<div class="gal gal-${b.gallery.length}">${b.gallery.map((g) => ({ color: a.color, ...g })).map((p) => `<figure>${zoom(p)}${U.pic(p, { ratio: b.gallery.length === 2 ? "4/3" : "3/4" })}</button><figcaption>${esc(p.caption || "")}</figcaption></figure>`).join("")}</div>`; }
    });
    flush();
    return { html: out, photos };
  };

  Z.pages.article = ({ id }) => {
    const a = Z.get(id);
    if (!a) return Z.pages.missing("That story is not here", "The address may be out of date. The archive lists everything we have published.");
    const by = Z.authors[a.author], b = body(a), i = Z.articles.indexOf(a), newer = Z.articles[i - 1], older = Z.articles[i + 1];
    const c = a.case && Z.cases[a.case], related = Z.related(a, 4);
    const head = `${U.status(a)}${U.catLink(a)}${a.kind && a.kind !== "news" ? `<span>${Z.kinds[a.kind]}</span>` : ""}`;
    /* a photo with an upright version shows that on phones, and all of itself on wide screens */
    const hero = !a.tall ? a.photo : matchMedia("(max-width: 780px)").matches ? { ...a.photo, src: a.tall, focus: "50% 8%" } : { ...a.photo, focus: "50% 50%" };
    const photo = (ratio) => `<figure class="art-photo"><button type="button" class="zoom" data-zoom="0" aria-label="View photograph larger" data-drift>${U.pic(hero, { ratio, eager: true })}</button><figcaption>${esc(a.photo.caption || "")}</figcaption></figure>`;
    const title = U.headline(a.title, "h1", "art-head", `data-fit="${a.layout === "type" ? 2 : a.title.length < 14 ? 2 : a.title.length < 34 ? 3 : a.layout === "wide" ? 3 : 4}" data-max="${a.layout === "split" ? 300 : 230}"`);
    const words = `<p class="meta">${head}</p>${title}<p class="art-sub">${esc(a.sub)}</p>`;

    const top = {
      split: `<header class="art-top split wrap"><div>${words}</div>${photo("4/5")}</header>`,
      wide: `<header class="art-top wide"><div class="wrap">${words}</div>${photo("21/9")}</header>`,
      type: `<header class="art-top type wrap">${words}</header>`
    }[a.layout] || "";

    const html = `
    <article>
      ${top}
      <div class="art-grid wrap">
        <aside class="art-side">
          <p class="by"><b>${esc(by.name)}</b><span>${esc(by.role)}</span></p>
          <dl><div><dt>Published</dt><dd><time datetime="${a.date}">${Z.date.long(a.date)}, ${Z.date.time(a.date)}</time></dd></div><div><dt>Filed from</dt><dd>${esc(a.place)}</dd></div><div><dt>In</dt><dd><a href="${link("archive", { pub: a.pub })}">${Z.publications[a.pub].name}</a></dd></div><div><dt>Reading time</dt><dd>${Z.plural(Z.minutes(a), "minute")}</dd></div></dl>
          <div class="art-tools">
            ${U.saveButton(a.id)}
            <div class="sizes" role="group" aria-label="Text size"><button type="button" data-size="-1" aria-label="Smaller text">A</button><button type="button" data-size="1" aria-label="Larger text">A</button></div>
            <button class="tool cols-btn" type="button" data-cols aria-pressed="true"><span>Two columns</span></button>
          </div>
        </aside>
        <div class="art-body" data-article>${a.layout === "type" ? photo("21/9") : ""}${b.html}
          <p class="tags">${a.tags.map((t) => `<a href="${link("search", { q: t })}">${esc(t)}</a>`).join("")}</p>
        </div>
      </div>
    </article>
    ${c ? `<section class="art-case"><div class="wrap"><div><p>This story is part of a case file</p><h2 class="t-l"><a href="${link("case", { id: a.case })}">${esc(c.title)}</a></h2></div><p>${esc(c.status)}. ${Z.plural(Z.inCase(a.case).length, "story", "stories")} and a timeline of ${Z.plural(c.timeline.length, "event")}.</p><a class="button" href="${link("case", { id: a.case })}">Open the case file</a></div></section>` : ""}
    ${`<div class="wrap art-ad">${U.ad(Z.adFor(a.id))}</div>`}
    ${related.length ? `<section class="related wrap">${U.sectionHead("Related coverage")}<div class="related-grid">${U.story.stack(related[0], { size: "t-l", ratio: "2/1" })}<div>${related.slice(1).map((r) => U.story.text(r, { sub: true })).join("")}</div></div></section>` : ""}
    <nav class="next wrap" aria-label="More stories">${newer ? `<a href="${U.to(newer)}"><small>Published after this</small><span class="t-m">${esc(newer.title)}</span></a>` : "<span></span>"}${older ? `<a href="${U.to(older)}"><small>Published before this</small><span class="t-m">${esc(older.title)}</span></a>` : "<span></span>"}</nav>
    <dialog class="viewer" aria-label="Photograph"><div class="viewer-in"></div><p></p><button type="button" data-v="close" aria-label="Close">${U.icon("close")}</button><button type="button" data-v="-1" aria-label="Previous photograph">${U.icon("prev")}</button><button type="button" data-v="1" aria-label="Next photograph">${U.icon("next")}</button></dialog>`;

    return {
      title: `${a.title} | ZUNB`, description: a.sub, active: a.cat, html,
      init(main) {
        Z.store.visit(a.id);
        const art = $("[data-article]", main), box = $(".art-grid", main);

        /* reading preferences */
        const setSize = (n) => { n = Math.max(-1, Math.min(3, n)); Z.store.set("size", n); box.style.setProperty("--step", n); $('[data-size="-1"]', main).disabled = n === -1; $('[data-size="1"]', main).disabled = n === 3; };
        const setCols = (on) => { Z.store.set("cols", on); box.classList.toggle("one-col", !on); const b2 = $("[data-cols]", main); b2.setAttribute("aria-pressed", on); $("span", b2).textContent = on ? "Two columns" : "One column"; };
        setSize(Z.store.get("size", 0)); setCols(Z.store.get("cols", true));

        /* photo viewer */
        const dlg = $(".viewer", main); let at = 0;
        const have = () => b.photos.filter((p) => !Z.missing.has(p.src));
        const showPhoto = (n) => { const all = have(); at = (n + all.length) % all.length; const p = all[at]; $(".viewer-in", dlg).innerHTML = U.pic(p, { ratio: "auto", reveal: false, eager: true }); $("p", dlg).textContent = (p.caption || "") + (all.length > 1 ? ` (${at + 1} of ${all.length})` : ""); $$('[data-v="1"],[data-v="-1"]', dlg).forEach((x) => (x.hidden = all.length < 2)); };
        dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") showPhoto(at + 1); if (e.key === "ArrowLeft") showPhoto(at - 1); });

        main.addEventListener("click", (e) => {
          const t = e.target.closest("button, a");
          if (e.target === dlg) dlg.close();
          if (!t) return; const d = t.dataset;
          if (d.size) setSize(Z.store.get("size", 0) + Number(d.size));
          else if ("cols" in d) Z.motion.swap(() => setCols(!Z.store.get("cols", true)));
          else if (d.zoom) { const p = b.photos[Number(d.zoom)]; if (Z.missing.has(p.src)) return; showPhoto(have().indexOf(p)); dlg.showModal(); }
          else if (d.v === "close") dlg.close();
          else if (d.v) showPhoto(at + Number(d.v));
        });

        /* remember how far this story was read */
        let sent = 0;
        const onProgress = (e) => { if (!art.isConnected) return document.removeEventListener("zunb:progress", onProgress); if (e.detail >= sent + 0.1 || (e.detail >= 0.99 && sent < 0.99)) { sent = e.detail; Z.store.progress(a.id, Math.round(sent * 100)); } };
        document.addEventListener("zunb:progress", onProgress);
      }
    };
  };

  Z.pages.missing = (title, text) => ({
    title: `${title} | ZUNB`,
    html: `<section class="page-top wrap">${U.headline(title, "h1", "t-xl")}<p class="page-line">${text}</p><p class="page-links"><a class="button" href="${link("archive")}">Open the archive</a><a class="button plain" href="${link("home")}">Go to the front page</a></p></section>`
  });
})();
