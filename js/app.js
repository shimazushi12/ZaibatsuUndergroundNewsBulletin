/* ==========================================================================
   App: draws the right page and handles moving between pages.
   ========================================================================== */
(() => {
  const Z = window.ZUNB, { $ } = Z, app = document.getElementById("app"), root = document.documentElement;
  const page = document.body.dataset.page;
  let current = {};

  /* Turns one of the site's own links into { page, params }. */
  const route = (href) => {
    const u = new URL(href, location.href), m = u.pathname.match(/(?:pages\/)?([\w-]+)\.html$/);
    if (u.origin !== location.origin && u.protocol !== "file:" && !Z.framed) return null;
    if (!m) return null;
    const name = m[1] === "index" ? "home" : m[1];
    return Z.pages[name] && name !== "missing" ? { page: name, params: Object.fromEntries(u.searchParams) } : null;
  };

  const draw = (r) => {
    current = r;
    const view = Z.pages[r.page](r.params);
    document.title = view.title;
    if (view.description) $('meta[name="description"]')?.setAttribute("content", view.description);
    app.innerHTML = Z.ui.header(r.page, view.active) + `<main id="main" tabindex="-1" class="page-${r.page}">${view.html}</main>` + Z.ui.footer();
    const main = $("#main");
    const mast = $(".mast"); root.dataset.mast = mast ? mast.offsetHeight - 20 : 60;
    Z.ui.wireHeader(); Z.motion.startTicker(); Z.motion.strips(main); Z.motion.scan(app);
    view.init?.(main);
    root.classList.remove("locked"); Z.motion.onScroll();
  };

  /* ---------- In a frame: pages swap in place, the address keeps a #name ---------- */
  const toHash = (r) => {
    const v = r.params;
    if (r.page === "home") return "front";
    if (r.page === "article" || r.page === "category" || r.page === "case") return `${r.page}-${v.id}`;
    if (r.page === "archive" && v.month) return `archive-${v.month}`;
    return r.page;
  };
  const fromHash = () => {
    const h = location.hash.slice(1); let m;
    if ((m = h.match(/^(article|category|case)-(.+)$/)) && m[0] !== "case-files") return { page: m[1], params: { id: m[2] } };
    if ((m = h.match(/^archive-(\d{4}-\d\d)$/))) return { page: "archive", params: { month: m[1] } };
    return Z.pages[h] && h !== "missing" ? { page: h, params: {} } : { page: "home", params: {} };
  };
  let own = "";
  const inPlace = (r, push = true) => {
    root.classList.add("leaving");
    setTimeout(() => {
      if (push) { own = toHash(r); if (location.hash.slice(1) !== own) location.hash = own; }
      root.classList.add("arriving"); draw(r); scrollTo(0, 0); $("#main").focus({ preventScroll: true }); Z.motion.arrive();
    }, Z.calm() ? 0 : 430);
  };
  if (Z.framed) addEventListener("hashchange", () => { const h = location.hash.slice(1); if (h === own) return; const r = fromHash(); if (h && toHash(r) !== h) return; own = h; inPlace(r, false); });

  Z.go = (href) => {
    const r = route(href);
    if (r && Z.framed) return inPlace(r);
    Z.motion.leave(() => { location.href = href; });
  };

  /* Keeps the address in step with filters, so a view can be bookmarked. */
  Z.setUrl = (name, params, title) => {
    if (title) document.title = title;
    if (Z.framed) return;
    try { history.replaceState(null, "", new URL(Z.link(name, params), location.href)); } catch { /* some browsers refuse this on local files */ }
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.getAttribute("href").startsWith("#")) return;
    if (!route(a.href)) return;
    e.preventDefault();
    Z.go(a.href);
  });

  draw(Z.framed ? fromHash() : { page, params: Object.fromEntries(new URLSearchParams(location.search)) });
  own = Z.framed ? location.hash.slice(1) : "";
  Z.motion.arrive();
})();
