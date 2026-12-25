/* ==========================================================================
   Core: small helpers, links, dates, the article index and saved data.
   ========================================================================== */
(() => {
  const Z = window.ZUNB;

  Z.$ = (sel, el = document) => el.querySelector(sel);
  Z.$$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  Z.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  Z.plural = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
  Z.calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Links ----------
     Pages are real files. When the site is shown inside another page's frame,
     app.js swaps pages in place instead, and these links still work. */
  Z.root = document.body.dataset.root || "";
  Z.framed = (() => { try { return window.self !== window.top; } catch { return true; } })();
  Z.link = (page, params = {}) => {
    const q = Object.entries(params).filter(([, v]) => v).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
    const file = page === "home" ? "index.html" : `pages/${page}.html`;
    return Z.root + file + (q ? "?" + q : "");
  };
  /* Where a picture may be: the folder set in site.js first, then photos itself. */
  Z.imgPaths = (src) => [Z.site.photoFolder || "photos", "photos"].filter((f, i, l) => l.indexOf(f) === i).flatMap((f) => [src, src.replace(/\.jpg$/, ".png")].map((s) => Z.root + encodeURI(`${f}/${s}`)));
  Z.img = (src) => Z.imgPaths(src)[0];

  /* ---------- Dates ---------- */
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const parse = (s) => { const [d, t = "00:00"] = s.split("T"); const [y, m, day] = d.split("-").map(Number); const [h, min] = t.split(":").map(Number); return new Date(y, m - 1, day, h, min); };
  Z.date = {
    parse,
    long: (s) => { const d = s instanceof Date ? s : parse(s); return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; },
    mid: (s) => { const d = parse(s); return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; },
    short: (s) => { const d = parse(s); return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`; },
    weekday: (s) => DAYS[parse(s).getDay()],
    dayName: (d) => DAYS[d.getDay()].slice(0, 3),
    time: (s) => s.split("T")[1] || "",
    month: (key) => { const [y, m] = key.split("-").map(Number); return `${MONTHS[m - 1]} ${y}`; },
    monthName: (key) => MONTHS[Number(key.split("-")[1]) - 1],
    key: (s) => s.slice(0, 7),
    day: (s) => s.slice(0, 10)
  };

  /* The date in Zaibatsu: today, some years ahead (yearsAhead in site.js). */
  Z.today = (plusDays = 0) => { const d = new Date(); return new Date(d.getFullYear() + (Z.site.yearsAhead || 0), d.getMonth(), d.getDate() + plusDays, d.getHours(), d.getMinutes()); };

  /* ---------- Articles ---------- */
  for (const a of Z.articles) a.photo = { src: a.id + ".jpg", alt: a.title, caption: a.caption || "", focus: a.focus, color: a.color };
  Z.articles.sort((a, b) => (a.date < b.date ? 1 : -1));
  const byId = new Map(Z.articles.map((a) => [a.id, a]));
  Z.get = (id) => byId.get(id);
  Z.latest = (n, skip = []) => Z.articles.filter((a) => !skip.includes(a.id)).slice(0, n);
  Z.isInvestigation = (a) => a.kind === "investigation" || a.kind === "exclusive";
  /* Picks the same advert for the same page every time. */
  Z.adFor = (key, shape) => { const l = Z.ads.filter((a) => !shape || a.shape === shape); let n = 0; for (const c of key) n = (n * 31 + c.charCodeAt(0)) >>> 0; return l[n % l.length]; };
  Z.inCategory = (cat) => Z.articles.filter((a) => (cat === "investigations" ? Z.isInvestigation(a) : a.cat === cat));
  Z.inCase = (id) => Z.articles.filter((a) => a.case === id);
  Z.months = () => [...new Set(Z.articles.map((a) => Z.date.key(a.date)))];

  /* Plain text of an article body, used by search and the reading time. */
  Z.text = (a) => {
    if (a._text) return a._text;
    const out = [];
    for (const b of a.body) {
      if (typeof b === "string") out.push(b);
      else if (b.h) out.push(b.h);
      else if (b.quote) out.push(b.quote, b.by || "");
      else if (b.facts) out.push(b.facts, ...b.items);
      else if (b.photo) out.push(b.caption || "");
      else if (b.gallery) out.push(...b.gallery.map((g) => g.caption || ""));
    }
    return (a._text = out.join(" "));
  };
  Z.minutes = (a) => Math.max(1, Math.round(Z.text(a).split(/\s+/).length / 210));

  /* Related coverage: same case counts most, then shared tags, then section. */
  Z.related = (a, n = 3) => Z.articles
    .filter((b) => b.id !== a.id)
    .map((b) => ({ b, s: (a.case && a.case === b.case ? 4 : 0) + b.tags.filter((t) => a.tags.includes(t)).length * 2 + (a.cat === b.cat ? 1 : 0) }))
    .filter((x) => x.s > 0).sort((x, y) => y.s - x.s || (x.b.date < y.b.date ? 1 : -1)).slice(0, n).map((x) => x.b);

  /* ---------- Search ----------
     Looks through stories, case files, adverts, classifieds, writers, sections
     and pages. Small words are ignored, spelling mistakes are corrected, and if
     no single thing has every word, the closest matches are shown. */
  const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’‘]/g, "'");
  const plain = (s) => " " + fold(s).replace(/'s\b/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim() + " ";
  Z.fold = fold;
  const SMALL = new Set("a an the of in on at to for and or is are was were be who whos what whats where when why how about do does did with by from my me i it its this that these there any some show find tell see search news story stories".split(" "));

  /* Everyday words the stories do not use, and where to look instead */
  const ALSO = { apartment: "flat", apartments: "flat", house: "homes", rent: "homes", work: "jobs", career: "jobs", hiring: "jobs", art: "culture", arts: "culture", movie: "culture", movies: "culture", film: "culture", concert: "culture", eat: "food", dinner: "food", restaurant: "food", soccer: "football", cinema: "culture", cops: "police", trial: "court", ad: "advert", ads: "advert", adverts: "advert", advertisement: "advert", advertisements: "advert", temperature: "weather", forecast: "weather", snow: "weather", metro: "trains", subway: "trains", cost: "prices", price: "prices" };

  /* Everything that can be found, apart from stories */
  let extra;
  const others = () => (extra ||= [
    ...Object.entries(Z.cases).map(([id, c]) => ({ type: "Case file", title: c.title, text: `${c.line} ${c.summary.join(" ")}`, href: Z.link("case", { id }) })),
    ...Z.ads.map((d) => ({ type: "Advert", title: d.brand, text: [d.line, d.text, d.foot].filter(Boolean).join(" "), href: Z.link("classifieds", { ad: d.id }) })),
    ...Z.classifieds.map((c) => ({ type: Z.classifiedGroups[c.group], title: c.title, text: c.text, more: "classifieds " + c.group, href: Z.link("classifieds", { group: c.group }) })),
    ...Object.values(Z.authors).filter((w) => w.name !== "Our readers").map((w) => ({ type: "Writer", title: w.name, text: w.role, href: Z.link("search", { q: w.name }), writer: true })),
    ...Object.entries(Z.categories).map(([id, c]) => ({ type: "Section", title: c.name, text: c.line, href: Z.link("category", { id }) })),
    { type: "Front page", title: `Today in ${Z.site.city}`, text: `Weather: ${Z.todayPanel.weather.text} Tonight: ${Z.todayPanel.tonight.map((t) => t.text).join(". ")}. Travel: ${Z.todayPanel.travel.map((t) => t.join(", ")).join(". ")}. Prices: ${Z.todayPanel.money.map((t) => t[0] + " " + t[1]).join(". ")}.`, more: "events", href: Z.link("home") },
    { type: "Page", title: "Classifieds", text: "Jobs, homes, things for sale, lost and found, notices and personal messages.", href: Z.link("classifieds") },
    { type: "Page", title: "Archive", text: "Every story by date, section and publication.", href: Z.link("archive") },
    { type: "Page", title: "Saved stories", text: "The stories you have saved.", more: "bookmarks", href: Z.link("library") },
    { type: "Page", title: "Reading history", text: "The stories you have opened.", href: Z.link("library", { tab: "history" }) },
    { type: "Page", title: "About ZUNB", text: "The newsroom, the publications and the Shimazu Universe.", more: "contact help", href: Z.link("about") }
  ].map((o) => ({ ...o, f: { title: plain(o.title), rest: plain(`${o.text} ${o.type} ${o.more || ""}`) } })));

  const fields = (a) => (a._f ||= { title: plain(a.title), sub: plain(a.sub), tags: plain([...a.tags, a.place, Z.categories[a.cat].name, Z.kinds[a.kind || "news"]].join(" ")), by: plain(Z.authors[a.author].name), body: plain(Z.text(a)) });

  /* Every word on the site with how often it appears, for spelling */
  let vocab;
  const words = () => {
    if (vocab) return vocab;
    vocab = new Map();
    const add = (t) => t.split(" ").forEach((w) => w.length > 2 && vocab.set(w, (vocab.get(w) || 0) + 1));
    Z.articles.forEach((a) => Object.values(fields(a)).forEach(add));
    others().forEach((o) => Object.values(o.f).forEach(add));
    return vocab;
  };
  const distance = (a, b, max) => {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let p2, p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i]; let low = i;
      for (let j = 1; j <= b.length; j++) {
        c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1);
        low = Math.min(low, c[j]);
      }
      if (low > max) return max + 1;
      p2 = p; p = c;
    }
    return p[b.length];
  };
  const known = (t) => { for (const w of words().keys()) if (w.startsWith(t) || (t.length > 3 && w.includes(t))) return true; return false; };
  const nearest = (t) => {
    const max = t.length < 4 ? 0 : t.length < 7 ? 1 : 2; let best = null;
    for (const [w, n] of words()) {
      const d = distance(t, w, max); if (d > max || (w[0] !== t[0] && (d > 1 || t.length < 6))) continue;
      const score = d * 100 - (w[0] === t[0] ? 40 : 0) - Math.min(n, 30);
      if (!best || score < best.score) best = { w, score };
    }
    return best && best.w;
  };

  /* "who is kaji oda" becomes { terms: ["kaiji", "oda"], fixed: "kaiji oda" } */
  const cache = new Map();
  Z.parse = (query) => {
    if (cache.has(query)) return cache.get(query);
    const all = plain(query).trim().split(" ").filter(Boolean), big = all.filter((t) => !SMALL.has(t)), use = big.length ? big : all;
    let changed = false;
    const terms = [...new Set(use.filter((t) => t.length > 1 || /\d/.test(t)).flatMap((t) => {
      if (known(t)) return t;
      if (t.length > 3 && t.endsWith("s") && known(t.slice(0, -1))) return t.slice(0, -1);
      if (ALSO[t]) return ALSO[t];
      const joined = t.length > 4 && phraseList().find((p) => p.k.replace(/ /g, "") === t);
      if (joined) return joined.k.trim().split(" ");
      const n = nearest(t); if (n) { changed = true; return n; } return t;
    }))];
    const out = { terms, fixed: changed ? terms.join(" ") : "" };
    if (cache.size > 200) cache.clear();
    cache.set(query, out); return out;
  };
  /* Short words must match whole words ("cat" is not "catch"), if there are any. */
  const whole = (t) => t.length < 4 && (words().has(t) || words().has(t + "s"));
  const hit = (field, t) => (whole(t) ? (field.includes(` ${t} `) || field.includes(` ${t}s `) ? 1 : 0) : field.includes(" " + t) ? 1 : t.length > 3 && field.includes(t) ? 0.5 : 0);
  const times = (field, t) => (whole(t) ? field.split(` ${t} `).length + field.split(` ${t}s `).length - 2 : field.split(" " + t).length - 1);
  const pattern = (query) => { const l = Z.parse(query).terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (whole(t) ? "s?(?![\\p{L}\\p{N}])" : "")); return l.length ? `(?<![\\p{L}\\p{N}])(?:${l.join("|")})` : ""; };
  /* Keeps things with every word; if there are none, those with the most words. */
  const rank = (list, terms, points) => {
    const scored = list.map((x) => { let n = 0, score = 0; for (const t of terms) { const s = points(x, t); if (s) { n++; score += s; } } return { x, n, score }; }).filter((r) => r.n);
    const top = Math.max(0, ...scored.map((r) => r.n));
    return { list: scored.filter((r) => r.n === top), top };
  };

  const run = (query) => {
    const { terms, fixed } = Z.parse(query);
    if (!terms.length) return { stories: [], others: [], fixed: "", close: false };
    const s = rank(Z.articles, terms, (a, t) => { const f = fields(a); return hit(f.title, t) * 14 + hit(f.tags, t) * 7 + hit(f.by, t) * 7 + hit(f.sub, t) * 5 + Math.min(5, times(f.body, t)); });
    const o = rank(others(), terms, (x, t) => hit(x.f.title, t) * 10 + hit(x.f.rest, t) * 3);
    const best = Math.max(s.top, o.top);
    return {
      stories: s.top === best ? s.list.sort((x, y) => y.score - x.score || (x.x.date < y.x.date ? 1 : -1)).map((r) => r.x) : [],
      others: o.top === best ? o.list.sort((x, y) => y.score - x.score).map((r) => r.x) : [],
      fixed, close: best > 0 && best < terms.length
    };
  };
  Z.find = run;
  Z.search = (query, { cat = "", sort = "best" } = {}) => {
    const l = run(query).stories.filter((a) => !cat || (cat === "investigations" ? Z.isInvestigation(a) : a.cat === cat));
    if (sort !== "best") l.sort((a, b) => (a.date < b.date ? 1 : -1) * (sort === "oldest" ? -1 : 1));
    return l;
  };

  /* Suggestions while somebody types: names, places, subjects, writers,
     sections, shops and case files. They come from the stories themselves,
     so new stories bring new suggestions. */
  let phrases;
  const phraseList = () => {
    if (phrases) return phrases;
    const map = new Map();
    const add = (label, note, href, n = 1) => { const k = plain(label), old = map.get(k); if (old) old.n += n; else map.set(k, { label, note, href, n, k }); };
    Object.entries(Z.categories).forEach(([id, c]) => add(c.name, "Section", Z.link("category", { id }), 3));
    Object.entries(Z.cases).forEach(([id, c]) => add(c.title, "Case file", Z.link("case", { id }), 2));
    Object.values(Z.authors).forEach((w) => w.name !== "Our readers" && add(w.name, w.role, null, 1));
    Z.articles.forEach((a) => [...a.tags, a.place].forEach((t) => add(t[0].toUpperCase() + t.slice(1), "", null, 1)));
    Z.ads.forEach((d) => add(d.brand, "Advert", Z.link("classifieds", { ad: d.id })));
    Object.entries(Z.classifiedGroups).forEach(([g, n]) => add(n, "Classifieds", Z.link("classifieds", { group: g })));
    return (phrases = [...map.values()]);
  };
  Z.suggest = (query, n = 6) => {
    const q = plain(query).trim(); if (!q) return [];
    const look = (t) => phraseList().map((p) => ({ p, s: p.k.startsWith(" " + t) ? 3 : p.k.includes(" " + t) ? 2 : 0 })).filter((x) => x.s);
    let l = look(q);
    if (!l.length) { const { terms } = Z.parse(query); const done = new Set(); l = [terms.join(" "), ...terms.filter((t) => t.length > 3)].filter(Boolean).flatMap(look).filter((x) => !done.has(x.p) && done.add(x.p)); }
    return l.sort((a, b) => b.s - a.s || b.p.n - a.p.n || a.p.label.length - b.p.label.length).slice(0, n).map(({ p }) => ({ ...p, href: p.href || Z.link("search", { q: p.label }) }));
  };

  /* Escapes text and marks the search terms in it. */
  Z.mark = (text, query) => {
    const find = pattern(query); if (!find) return Z.esc(text);
    return text.split(new RegExp(`(${find})`, "giu")).map((p, i) => (i % 2 ? `<mark>${Z.esc(p)}</mark>` : Z.esc(p))).join("");
  };
  Z.snippet = (a, query) => {
    const text = Z.text(a), f = fold(text), find = pattern(query), at = find ? f.search(new RegExp(find, "u")) : -1;
    if (at < 0) return a.sub;
    let from = Math.max(0, at - 90), to = Math.min(text.length, at + 150);
    if (from) from = text.indexOf(" ", from) + 1;
    if (to < text.length) to = text.lastIndexOf(" ", to);
    return (from ? "… " : "") + text.slice(from, to) + (to < text.length ? " …" : "");
  };

  /* ---------- Saved data ----------
     Kept in this browser only. Falls back to memory if storage is blocked. */
  const memory = {};
  const read = (k, d) => { try { const v = localStorage.getItem("zunb:" + k); return v === null ? (memory[k] ?? d) : JSON.parse(v); } catch { return memory[k] ?? d; } };
  const write = (k, v) => { memory[k] = v; try { localStorage.setItem("zunb:" + k, JSON.stringify(v)); } catch { /* memory only */ } document.dispatchEvent(new CustomEvent("zunb:store", { detail: k })); };
  Z.store = {
    get: read, set: write,
    saved: () => read("saved", []).filter((s) => byId.has(s.id)),
    isSaved: (id) => read("saved", []).some((s) => s.id === id),
    toggleSaved(id) {
      const list = read("saved", []), on = list.some((s) => s.id === id);
      write("saved", on ? list.filter((s) => s.id !== id) : [{ id, at: Date.now() }, ...list]);
      return !on;
    },
    history: () => read("history", []).filter((h) => byId.has(h.id)),
    visit(id) {
      const list = read("history", []), old = list.find((h) => h.id === id);
      write("history", [{ id, at: Date.now(), progress: old ? old.progress : 0 }, ...list.filter((h) => h.id !== id)].slice(0, 60));
    },
    progress(id, p) {
      const list = read("history", []), h = list.find((x) => x.id === id);
      if (h && p > h.progress) { h.progress = p; write("history", list); }
    },
    forget(id) { write("history", read("history", []).filter((h) => h.id !== id)); },
    clear(k) { write(k, []); }
  };
})();
