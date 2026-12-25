/* ==========================================================================
   Motion. One idea runs through all of it: the ground line. Pictures, pages
   and headlines come up from below it. Everything here respects the reader's
   reduced-motion setting, and nothing is hidden if a script fails.
   ========================================================================== */
(() => {
  const Z = window.ZUNB, { $, $$ } = Z, root = document.documentElement;

  /* ---------- Reveals on scroll ---------- */
  let io, near;
  const scan = (el = document) => {
    fit(el);
    /* fetch photographs a screen or so before they are needed */
    if ("IntersectionObserver" in window) {
      near ||= new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { const im = $("img", e.target); if (im) im.loading = "eager"; near.unobserve(e.target); } }), { rootMargin: "1200px 0px" });
      $$(".pic", el).forEach((p) => near.observe(p));
    }
    if (Z.calm() || !("IntersectionObserver" in window)) { root.classList.remove("motion"); return; }
    root.classList.add("motion");
    io ||= new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in"); io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    $$("[data-words]", el).forEach((h) => { $$(".w > span", h).forEach((w, i) => w.style.setProperty("--i", Math.min(i, 14))); io.observe(h); });
    $$("[data-reveal]", el).forEach((p) => io.observe(p));
  };

  /* ---------- Headlines that fill their column ----------
     data-fit="2" means: on at most two lines. data-max is the largest size
     in pixels. Phones never go above 14% of the width of the screen. */
  const fitOne = (h) => {
    const lines = Number(h.dataset.fit), box = h.clientWidth;
    if (!box) return;
    let lo = 30, hi = Math.min(Number(h.dataset.max || 92), innerWidth * 0.14);
    const ws = $$(".w", h);
    const fits = (s) => {
      h.style.fontSize = s + "px";
      return new Set(ws.map((x) => x.offsetTop)).size <= lines && ws.every((x) => x.offsetWidth - s * 0.16 <= box);
    };
    for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; fits(m) ? (lo = m) : (hi = m); }
    h.style.fontSize = Math.floor(lo) + "px";
  };
  const fit = (el = document) => $$("[data-fit]", el).forEach(fitOne);
  let w = innerWidth, fitTimer;
  addEventListener("resize", () => { if (innerWidth === w) return; w = innerWidth; clearTimeout(fitTimer); fitTimer = setTimeout(() => fit(), 80); });
  const settle = () => { fit(); Z.ui?.moveLine(); };
  document.fonts?.ready.then(settle);
  document.fonts?.addEventListener?.("loadingdone", settle);

  /* ---------- Changing content in place ----------
     Uses the browser's own view transitions where it has them. */
  const swap = (change, kind = "list") => {
    if (Z.calm() || !document.startViewTransition) { change(); return Promise.resolve(); }
    root.dataset.swap = kind;
    const t = document.startViewTransition(change);
    return t.finished.catch(() => {}).then(() => { if (root.dataset.swap === kind) delete root.dataset.swap; });
  };

  /* ---------- Page curtain ---------- */
  const curtain = () => $(".curtain");
  const leave = (then) => {
    if (Z.calm() || !curtain()) return then();
    try { sessionStorage.setItem("zunb:nav", Date.now()); } catch { /* fine without it */ }
    root.classList.remove("arriving"); root.classList.add("leaving");
    setTimeout(then, 430);
  };
  const arrive = () => {
    root.classList.remove("leaving");
    if (!root.classList.contains("arriving")) return;
    requestAnimationFrame(() => requestAnimationFrame(() => { root.classList.add("arrived"); setTimeout(() => root.classList.remove("arriving", "arrived"), 620); }));
  };
  addEventListener("pageshow", (e) => { if (e.persisted) root.classList.remove("leaving", "arriving", "arrived"); });

  /* ---------- Scroll-linked pieces ---------- */
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = scrollY;
    root.classList.toggle("scrolled", y > (Number(root.dataset.mast) || 60));
    const p = $(".progress"), art = $("[data-article]");
    if (p && art) {
      const r = art.getBoundingClientRect(), n = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
      p.style.transform = `scaleX(${n})`;
      document.dispatchEvent(new CustomEvent("zunb:progress", { detail: n }));
    }
    if (!Z.calm()) $$("[data-drift]").forEach((d) => {
      const r = d.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const im = $("img", d);
      if (im) im.style.translate = `0 ${(((r.top + r.height / 2) / innerHeight - 0.5) * -5).toFixed(2)}%`;
    });
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);

  /* ---------- Ticker ---------- */
  const startTicker = () => {
    const run = $(".ticker-run"); if (!run) return;
    run.style.setProperty("--time", Math.max(24, run.firstElementChild.offsetWidth / 55) + "s");
    const set = (off) => { $(".ticker").classList.toggle("paused", off); const b = $("[data-ticker]"); b.innerHTML = Z.ui.icon(off ? "play" : "pause"); b.setAttribute("aria-label", off ? "Play headlines" : "Pause headlines"); };
    set(Z.store.get("ticker-off", false));
    $("[data-ticker]").addEventListener("click", () => { const off = !$(".ticker").classList.contains("paused"); set(off); Z.store.set("ticker-off", off); });
  };

  /* Case strip: buttons go quiet at either end */
  const strips = (el = document) => $$("[data-strip]", el).forEach((s) => {
    const ol = $("ol", s), [a, b] = $$("[data-step]", s);
    const set = () => { a.parentElement.hidden = ol.scrollWidth <= ol.clientWidth + 4; a.disabled = ol.scrollLeft < 4; b.disabled = ol.scrollLeft + ol.clientWidth > ol.scrollWidth - 4; };
    ol.addEventListener("scroll", set, { passive: true }); set();
    ol.addEventListener("keydown", (e) => { const k = { ArrowLeft: a, ArrowRight: b }[e.key]; if (k && e.target === ol) { e.preventDefault(); k.click(); } });
  });

  Z.motion = { scan, fit, swap, leave, arrive, startTicker, strips, onScroll };
})();
