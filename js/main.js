(function () {
  "use strict";

  const SITE = window.SITE || {};
  const PROJECTS = window.PROJECTS || [];
  const page = document.body.dataset.page;

  /* ---------- helpers ---------- */

  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const imgPath = (p, file) => `images/${p.slug}/${file}`;
  const projectUrl = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;

  // Red "markup" note for content that hasn't been filled in yet. Only shown in
  // the local preview (localhost or an opened file), never on the public site.
  const PREVIEW = /^(localhost|127\.0\.0\.1|)$/.test(location.hostname);
  const todo = (text) => (PREVIEW ? `<span class="todo">${esc(text)}</span>` : "");
  const orTodo = (value, text) => (value ? esc(value) : todo(text));

  // Known sizes (js/image-sizes.js) let the browser reserve space before an image loads.
  const SIZES = window.IMAGE_SIZES || {};
  function image(src, alt, label) {
    const size = SIZES[src.replace(/^images\//, "")];
    const dims = size ? ` width="${size[0]}" height="${size[1]}"` : "";
    return `<img src="${esc(src)}" alt="${esc(alt)}"${dims} loading="lazy" decoding="async" data-label="${esc(label)}">`;
  }

  // Swap any image that fails to load for a hatched placeholder showing the expected path.
  function armPlaceholders(root) {
    root.querySelectorAll("img[data-label]").forEach((img) => {
      const swap = () => {
        const ph = document.createElement("div");
        ph.className = "ph";
        ph.innerHTML = `<span>${esc(img.dataset.label)}</span><code>${esc(img.getAttribute("src"))}</code>`;
        img.replaceWith(ph);
      };
      if (img.complete && img.naturalWidth === 0) swap();
      else img.addEventListener("error", swap, { once: true });
    });
  }

  /* ---------- shared: nav, footer ---------- */

  document.querySelectorAll("[data-nav]").forEach((a) => {
    const target = a.dataset.nav;
    if (target === page || (page === "project" && target === "projects")) {
      a.setAttribute("aria-current", "page");
    }
  });
  document.querySelectorAll("[data-site-name]").forEach((el) => (el.textContent = SITE.name || ""));
  document.querySelectorAll("[data-affiliation]").forEach((el) => (el.textContent = SITE.affiliation || ""));
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Home: technical-pen loops round the links ---------- */

  // Each loop is drawn in a 100 x 40 box. Re-plot it in the link's real pixel
  // size so the line keeps one even weight however wide the word is.
  const LOOPS = [
    "M13 9 C30 2 76 1 92 9 C101 15 100 29 86 34 C64 41 25 40 10 33 C0 28 1 15 13 8 C25 2 46 1 60 4",
    "M10 11 C24 3 74 0 91 8 C100 13 101 28 88 34 C70 41 28 41 12 35 C1 30 0 17 11 10 C22 4 40 2 55 3",
    "M15 8 C34 1 80 3 93 11 C101 17 98 31 83 35 C61 40 22 39 9 32 C1 27 2 14 15 9 C28 4 50 2 63 5",
  ];
  const penLoop = (i) =>
    `<svg class="pencil" aria-hidden="true" focusable="false"><path pathLength="1" d="${LOOPS[i % LOOPS.length]}"/></svg>`;
  function fitLoops() {
    document.querySelectorAll(".pencil").forEach((svg) => {
      const path = svg.querySelector("path");
      if (!path.dataset.d) path.dataset.d = path.getAttribute("d");
      const { width: w, height: h } = svg.getBoundingClientRect();
      if (!w || !h) return;
      let i = 0;
      // The curved ends (first and last 18 units) keep their drawn proportions;
      // only the straight middle stretches, so long names don't squash the ends.
      const u = h / 40, E = 18;
      const sx = w > 100 * u
        ? (x) => x <= E ? x * u : x >= 100 - E ? w - (100 - x) * u
            : E * u + (x - E) / (100 - 2 * E) * (w - 2 * E * u)
        : (x) => x * w / 100;
      const d = path.dataset.d.replace(/-?\d*\.?\d+/g, (n) =>
        (i++ % 2 ? +n * u : sx(+n)).toFixed(1));
      svg.setAttribute("viewBox", `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);
      path.setAttribute("d", d);
    });
  }
  // The menu at the top of every inner page gets the same loops as the projects list.
  document.querySelectorAll(".mh-nav a").forEach((a, i) => a.insertAdjacentHTML("beforeend", penLoop(i)));
  fitLoops();
  addEventListener("resize", fitLoops);
  if (document.fonts) document.fonts.ready.then(fitLoops);


  /* ---------- Work (home) ---------- */

  // Projects page: a stack of cards. The front card is largest; each one behind
  // sits higher and smaller so its title band peeks out above the next.
  function renderWork() {
    const deck = document.getElementById("deck");
    if (!deck) return;
    const N = PROJECTS.length;
    deck.style.setProperty("--n", N);
    deck.innerHTML = PROJECTS.map((p, i) => `
      <a class="deck-card" href="${projectUrl(p)}" data-i="${i}">
        <span class="deck-band">
          <span class="deck-title">${esc(p.title)}</span>
        </span>
        <span class="deck-img">${image(imgPath(p, p.cover), `${p.title}: cover image`, "Cover image")}</span>
      </a>`).join("");
    // Every card is on screen at once, so load all the images straight away.
    deck.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
    armPlaceholders(deck);

    // The same projects as a plain list: click one to open it, hover to preview it in the stack.
    const list = document.querySelector("[data-deck-list]");
    if (list) {
      list.innerHTML = PROJECTS.map((p, i) => `
        <li><a href="${projectUrl(p)}" data-i="${i}">${esc(p.title)}${penLoop(i)}</a>${p.kind ? ` <span class="deck-kind">(${esc(p.kind)})</span>` : ""}</li>`).join("");
      renderWriting(list, N);
      fitLoops();
      list.addEventListener("mouseover", (e) => {
        const a = e.target.closest("a[data-i]");
        if (a && Number(a.dataset.i) !== current) go(Number(a.dataset.i));
      });
      list.addEventListener("focusin", (e) => {
        const a = e.target.closest("a[data-i]");
        if (a) go(Number(a.dataset.i));
      });
    }
    const listLinks = list ? Array.from(list.querySelectorAll("a[data-i]")) : [];

    const cards = Array.from(deck.querySelectorAll(".deck-card"));
    const countEl = document.querySelector("[data-deck-count]");
    const metaEl = document.querySelector("[data-deck-meta]");
    let current = 0;

    const layout = () => {
      cards.forEach((c, i) => {
        const d = (i - current + N) % N;           // 0 = front
        c.style.setProperty("--d", d);
        c.style.zIndex = N - d;
        c.classList.toggle("is-front", d === 0);
        if (d === 0) c.setAttribute("aria-current", "true"); else c.removeAttribute("aria-current");
      });
      listLinks.forEach((a, i) => a.classList.toggle("is-current", i === current));
      const p = PROJECTS[current];
      if (countEl) countEl.textContent = `${pad(current + 1)} / ${pad(N)}`;
      if (metaEl) metaEl.textContent = [p.type, p.location].filter(Boolean).join(" · ");
    };
    const go = (i) => { current = (i + N) % N; layout(); };
    const step = (dir) => go(current + dir);

    // A back card is brought forward; the front card opens its project.
    deck.addEventListener("click", (e) => {
      const c = e.target.closest(".deck-card");
      if (!c) return;
      const i = Number(c.dataset.i);
      if (i !== current) { e.preventDefault(); go(i); }
    });
    deck.addEventListener("focusin", (e) => {
      const c = e.target.closest(".deck-card");
      if (c && Number(c.dataset.i) !== current) go(Number(c.dataset.i));
    });
    document.addEventListener("keydown", (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); step(1); }
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });

    // Scrolling moves through the stack, one card per gesture (unless the page
    // itself is too tall for the screen, then scrolling behaves normally).
    let acc = 0, locked = false;
    window.addEventListener("wheel", (e) => {
      if (document.documentElement.scrollHeight > window.innerHeight + 4) return;
      if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      e.preventDefault();
      if (locked) return;
      acc += e.deltaY;
      if (Math.abs(acc) > 30) {
        step(acc > 0 ? 1 : -1);
        acc = 0; locked = true;
        setTimeout(() => { locked = false; }, 550);
      }
    }, { passive: false });

    // Swipe up/down on the stack.
    let y0 = null;
    deck.addEventListener("touchstart", (e) => { y0 = e.touches[0].clientY; }, { passive: true });
    deck.addEventListener("touchend", (e) => {
      if (y0 === null) return;
      const dy = y0 - e.changedTouches[0].clientY;
      if (Math.abs(dy) > 40) step(dy > 0 ? 1 : -1);
      y0 = null;
    });

    layout();
  }


  /* ---------- Projects page: Writing, at the end of the list ---------- */

  // "Writing" opens on hover (or a tap / click) to show each piece: a finished
  // one opens its PDF, one still in progress shows a "Work in progress" screen.
  function renderWriting(list, n) {
    const items = [].concat(SITE.writing || []).filter((w) => w && w.title);
    if (!items.length) return;
    list.insertAdjacentHTML("beforeend", `
        <li class="writing">
          <button class="writing-toggle" type="button" aria-expanded="false" aria-controls="writing-list">Writing${penLoop(n)}</button>${SITE.writingKind ? ` <span class="deck-kind">(${esc(SITE.writingKind)})</span>` : ""}
          <div class="writing-drawer">
            <ol class="writing-list" id="writing-list">${items.map((w, i) => `
              <li><a href="${w.wip || !w.pdf ? "#" : esc(w.pdf)}"${w.wip || !w.pdf ? ` data-wip="${i}"` : ` target="_blank" rel="noopener"`}>${esc(w.title)}${penLoop(n + 1 + i)}</a>${w.kind ? ` <span class="deck-kind">(${esc(w.kind)})</span>` : ""}</li>`).join("")}
            </ol>
          </div>
        </li>`);

    const li = list.querySelector(".writing");
    const toggle = li.querySelector(".writing-toggle");
    const set = (open) => {
      li.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    const hover = matchMedia("(hover: hover)").matches;
    toggle.addEventListener("click", (e) => {
      // With a mouse the hover has already opened it: a click shouldn't shut it again.
      // (Keyboard presses have detail 0, so Enter / Space still toggle.)
      if (hover && e.detail) return set(true);
      set(!li.classList.contains("is-open"));
    });
    // Hover opens it on devices with a mouse; leaving closes it again.
    if (hover) {
      li.addEventListener("mouseenter", () => set(true));
      li.addEventListener("mouseleave", () => { if (!li.contains(document.activeElement)) set(false); });
    }
    li.addEventListener("focusout", (e) => { if (!li.contains(e.relatedTarget)) set(false); });
    // The pen loops round the pieces need their real size once the drawer has opened.
    li.querySelector(".writing-drawer").addEventListener("transitionend", fitLoops);

    // Work in progress screen.
    const dlg = document.createElement("dialog");
    dlg.className = "wip";
    dlg.setAttribute("aria-labelledby", "wip-title");
    dlg.innerHTML = `
      <div class="wip-sheet">
        <p class="wip-band mono"><span>Work in progress</span></p>
        <h2 id="wip-title" class="wip-title"></h2>
        <p class="wip-sub"></p>
        <p class="wip-note">This piece is still being written. Please check back soon.</p>
        <button class="wip-close mono" type="button">Close ✕</button>
      </div>`;
    document.body.appendChild(dlg);
    dlg.querySelector(".wip-close").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    li.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-wip]");
      if (!a) return;
      e.preventDefault();
      const w = items[Number(a.dataset.wip)];
      dlg.querySelector(".wip-title").textContent = w.title;
      dlg.querySelector(".wip-sub").textContent = w.subtitle || "";
      dlg.showModal();
    });
  }


  /* ---------- Project page ---------- */

  function renderProject() {
    const main = document.getElementById("project");
    const slug = new URLSearchParams(location.search).get("p");
    const index = PROJECTS.findIndex((p) => p.slug === slug);

    if (index < 0) {
      document.title = `Project not found · ${SITE.name}`;
      main.innerHTML = `
        <section class="notfound">
          <p class="mono label">Error 404</p>
          <h1>Project not found</h1>
          <p><a class="textlink" href="projects.html">Back to all projects</a></p>
        </section>`;
      return;
    }

    const p = PROJECTS[index];
    const total = PROJECTS.length;
    const prev = PROJECTS[(index - 1 + total) % total];
    const next = PROJECTS[(index + 1) % total];
    document.title = `${p.title} · ${SITE.name}`;

    const meta = [
      ["Year", p.year],
      ["Location", p.location],
      ["Type", p.type],
      ["Stage", p.stage],
      ["Collaborators", p.collaborators],
      ["Tools", p.tools]
    ];
    // Year, location and type are always expected; the rest only show when filled in.
    const required = ["Year", "Location", "Type"];
    const metaRows = meta
      .filter(([k, v]) => v || required.includes(k))
      .map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${orTodo(v, `Add ${k.toLowerCase()}`)}</dd></div>`)
      .join("");

    const description = p.description && p.description.length
      ? p.description.map((para) => `<p>${esc(para)}</p>`).join("")
      : `<p>${todo("Add a project description in js/projects.js")}</p>`;

    // Contents: one link per section, so visitors can skip straight to it.
    const contents = (p.sections || []).length ? `
          <nav class="contents" aria-label="Contents">
            <p class="contents-label mono">Contents</p>
            <ol>${p.sections.map((s, si) => {
              const letter = String.fromCharCode(65 + si);
              const n = s.images.length;
              return `
              <li><a href="#section-${letter}">
                <span class="psection-letter mono">${letter}</span>
                <span class="contents-title">${esc(s.title)}</span>
                <span class="contents-count mono">${pad(n)}</span>
              </a></li>`;
            }).join("")}
            </ol>
          </nav>` : "";

    // Each section: a key on the left (title, description, numbered captions)
    // that stays in view while the figures on the right scroll past.
    const sections = (p.sections || []).map((s, si) => {
      const letter = String.fromCharCode(65 + si);
      const figId = (j) => `fig-${letter}-${pad(j + 1)}`;
      const figs = s.images.map((im, j) => {
        const fig = `${letter}.${pad(j + 1)}`;
        const caption = im.caption || "";
        return `
          <figure class="fig${im.wide ? " wide" : ""}${im.tall ? " tall" : ""}" id="${figId(j)}">
            <div class="fig-frame">
              <span class="fig-tag mono" aria-hidden="true">${fig}</span>
              ${im.youtube
                ? `<div class="fig-video"><iframe src="https://www.youtube-nocookie.com/embed/${esc(im.youtube)}?rel=0" title="${esc(caption || `${p.title}, figure ${fig}`)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`
                : image(imgPath(p, im.src), caption || `${p.title}, figure ${fig}`, caption || `Fig. ${fig}`)}
            </div>
            <figcaption><span class="mono">${fig}</span> ${caption ? esc(caption) : todo("Add caption")}</figcaption>
          </figure>`;
      }).join("");
      const keyItems = s.images.map((im, j) => `
            <li><a href="#${figId(j)}" data-fig="${figId(j)}">
              <span class="key-num mono">${letter}.${pad(j + 1)}</span>
              <span class="key-cap">${im.caption ? esc(im.caption) : todo("Add caption")}</span>
            </a></li>`).join("");
      const desc = []
        .concat(s.description || [])
        .map((para) => `<p>${esc(para)}</p>`).join("");
      return `
        <section class="psection" id="section-${letter}" aria-labelledby="sec-${letter}">
          <aside class="key">
            <div class="key-inner">
              <header class="key-head">
                <span class="psection-letter mono">${letter}</span>
                <h2 id="sec-${letter}">${esc(s.title)}</h2>
              </header>
              ${desc ? `<div class="key-desc">${desc}</div>` : ""}
              <p class="key-label mono">Key · ${pad(s.images.length)} ${s.images.length === 1 ? "figure" : "figures"}</p>
              <ol class="key-list">${keyItems}</ol>
            </div>
          </aside>
          <div class="gallery">${figs}</div>
        </section>`;
    }).join("");

    main.innerHTML = `
      <nav class="crumbs mono" aria-label="Breadcrumb">
        <a href="projects.html">Projects</a><span aria-hidden="true">/</span><span>Sheet ${pad(index + 1)} of ${pad(total)}</span>
      </nav>

      <header class="phead">
        <h1>${esc(p.title)}</h1>
        <p class="psub">${orTodo(p.subtitle, "Add a subtitle")}</p>
      </header>

      <div class="pinfo">
        <div class="pside">
          <dl class="meta">${metaRows}</dl>
          ${contents}
        </div>
        <div class="pdesc">${description}</div>
      </div>

      <figure class="fig wide cover">
        <div class="fig-frame">${image(imgPath(p, p.cover), `${p.title}: cover image`, "Cover image")}</div>
      </figure>

      ${sections}

      <nav class="pager" aria-label="More projects">
        <a class="pager-link" href="${projectUrl(prev)}">
          <span class="mono muted">← Previous</span><span class="pager-title">${esc(prev.title)}</span>
        </a>
        <a class="pager-link next" href="${projectUrl(next)}">
          <span class="mono muted">Next →</span><span class="pager-title">${esc(next.title)}</span>
        </a>
      </nav>`;

    armPlaceholders(main);
    setupLightbox(main);
    setupKeys(main);

    // The page is built after load, so jump to a linked section ourselves.
    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView({ behavior: "instant" });
    }
  }

  /* ---------- Section keys: highlight the figure in view ---------- */

  function setupKeys(root) {
    const links = new Map();
    root.querySelectorAll(".key-list a[data-fig]").forEach((a) => links.set(a.dataset.fig, a));
    if (!links.size) return;

    // Hovering a key entry marks its figure, and the other way round.
    const mark = (id, on) => {
      const fig = document.getElementById(id);
      if (fig) fig.classList.toggle("is-hover", on);
      const a = links.get(id);
      if (a) a.classList.toggle("is-hover", on);
    };
    links.forEach((a, id) => {
      a.addEventListener("mouseenter", () => mark(id, true));
      a.addEventListener("mouseleave", () => mark(id, false));
      const fig = document.getElementById(id);
      if (fig) {
        fig.addEventListener("mouseenter", () => mark(id, true));
        fig.addEventListener("mouseleave", () => mark(id, false));
      }
    });

    // The current figure is the one under a line 40% of the way down the
    // screen (or, between figures, the last one above it in that section).
    const figs = Array.from(links.keys()).map((id) => document.getElementById(id)).filter(Boolean);
    let last = null;
    const update = () => {
      const line = window.innerHeight * 0.4;
      let best = null, bestTop = -Infinity;
      for (const fig of figs) {
        const r = fig.getBoundingClientRect();
        if (r.top > line) continue;
        const sec = fig.closest(".psection").getBoundingClientRect();
        if (sec.bottom < line) continue;       // that section has finished
        // Lowest row wins; within a row (same top) the left-hand figure wins.
        if (r.top > bestTop + 2) { best = fig.id; bestTop = r.top; }
      }
      if (best === last) return;
      last = best;
      links.forEach((a, id) => {
        const on = id === best;
        a.classList.toggle("is-current", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        // Keep the current entry visible inside a long key.
        if (on) {
          const box = a.closest(".key-inner");
          if (box && box.scrollHeight > box.clientHeight) {
            const r = a.getBoundingClientRect(), b = box.getBoundingClientRect();
            if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - b.height / 3;
          }
        }
      });
    };
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; update(); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Images loading in shifts the layout, so re-check as they arrive.
    figs.forEach((f) => f.querySelector("img") && f.querySelector("img").addEventListener("load", onScroll, { once: true }));
    update();
  }

  /* ---------- Lightbox ---------- */

  function setupLightbox(root) {
    const lb = document.createElement("div");
    lb.className = "lb";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image viewer");
    lb.innerHTML = `
      <button class="lb-btn lb-close mono" type="button" aria-label="Close">Close ✕</button>
      <button class="lb-btn lb-prev" type="button" aria-label="Previous image">←</button>
      <figure class="lb-fig"><img alt=""><figcaption class="mono"></figcaption></figure>
      <button class="lb-btn lb-next" type="button" aria-label="Next image">→</button>`;
    document.body.appendChild(lb);

    const lbImg = lb.querySelector("img");
    const lbCap = lb.querySelector("figcaption");
    let items = [];
    let current = 0;
    let returnFocus = null;

    const show = (i) => {
      current = (i + items.length) % items.length;
      const img = items[current];
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      const cap = img.closest("figure").querySelector("figcaption");
      lbCap.textContent = cap ? cap.textContent.trim() : "";
      const multiple = items.length > 1;
      lb.querySelector(".lb-prev").hidden = !multiple;
      lb.querySelector(".lb-next").hidden = !multiple;
    };
    const open = (img) => {
      // Only real, loaded images (placeholders are skipped).
      items = Array.from(root.querySelectorAll(".fig:not(.cover) .fig-frame img"));
      const i = items.indexOf(img);
      if (i < 0) return;
      returnFocus = document.activeElement;
      lb.hidden = false;
      document.body.classList.add("lb-open");
      show(i);
      lb.querySelector(".lb-close").focus();
    };
    const close = () => {
      lb.hidden = true;
      document.body.classList.remove("lb-open");
      lbImg.removeAttribute("src");
      if (returnFocus) returnFocus.focus();
    };

    root.addEventListener("click", (e) => {
      const img = e.target.closest(".fig-frame img");
      if (img) open(img);
    });
    root.addEventListener("keydown", (e) => {
      const img = e.target.closest && e.target.closest(".fig-frame img");
      if (img && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(img); }
    });
    // Make images keyboard-reachable once they've loaded.
    root.querySelectorAll(".fig:not(.cover) .fig-frame img").forEach((img) => {
      img.addEventListener("load", () => {
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", `Open: ${img.alt}`);
      }, { once: true });
    });

    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
    lb.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(current - 1);
      else if (e.key === "ArrowRight") show(current + 1);
      else if (e.key === "Tab") {
        // Keep focus inside the viewer.
        const btns = Array.from(lb.querySelectorAll("button:not([hidden])"));
        const first = btns[0], last = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- Contact ---------- */

  /* ---------- About ---------- */

  function renderAbout() {
    // Empty for now: write the text in js/config.js (about) when ready.
    const el = document.querySelector("[data-about]");
    if (!el) return;
    const paras = [].concat(SITE.about || []).filter(Boolean);
    el.innerHTML = paras.length
      ? paras.map((para) => `<p>${esc(para)}</p>`).join("")
      : `<p>${todo("Add your About text in js/config.js")}</p>`;

    // Education and Work experience: a title, where, then detail lines or text.
    document.querySelectorAll("[data-cv]").forEach((list) => {
      const items = [].concat(SITE[list.dataset.cv] || []).filter((it) => it && it.title);
      list.innerHTML = items.map((it) => `
        <li class="cv-item">
          <h3 class="cv-title">${esc(it.title)}</h3>
          ${it.place ? `<p class="cv-place">${esc(it.place)}</p>` : ""}
          ${[].concat(it.detail || []).map((d) => `<p class="cv-detail">${esc(d)}</p>`).join("")}
          ${it.text ? `<p class="cv-text">${esc(it.text)}</p>` : ""}
          ${it.url ? `<p class="cv-text"><a class="textlink" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.linkText || it.url)} ↗</a></p>` : ""}
        </li>`).join("");
      if (!items.length) list.closest(".cv-block").hidden = true;
    });
  }

  function renderContact() {
    const emailEl = document.querySelector("[data-email]");
    if (emailEl) {
      emailEl.innerHTML = SITE.email
        ? `<a class="textlink" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`
        : todo("Add your email in js/config.js");
    }

    // On the public site, hide contact details that haven't been filled in yet.
    if (emailEl && !SITE.email && !PREVIEW) emailEl.closest(".detail").hidden = true;
    const socialEl = document.querySelector("[data-socials]");
    if (socialEl) {
      const links = (SITE.socials || []).filter((s) => s && s.url);
      socialEl.innerHTML = links.length
        ? links.map((s) => `<li><a class="textlink" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></li>`).join("")
        : `<li>${todo("Add social links in js/config.js")}</li>`;
      if (!links.length && !PREVIEW) socialEl.closest(".detail").hidden = true;
    }

    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    const button = form.querySelector("button[type=submit]");
    const say = (msg, kind) => {
      status.textContent = msg;
      status.dataset.kind = kind || "";
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.elements._gotcha.value) return; // spam trap
      if (!form.reportValidity()) return;

      const data = new FormData(form);

      if (SITE.formEndpoint) {
        button.disabled = true;
        say("Sending…");
        try {
          const res = await fetch(SITE.formEndpoint, {
            method: "POST",
            body: data,
            headers: { Accept: "application/json" }
          });
          if (!res.ok) throw new Error(res.statusText);
          form.reset();
          say("Thank you. Your message has been sent.", "ok");
        } catch (err) {
          say(
            SITE.email
              ? `Sorry, something went wrong. Please email ${SITE.email} directly.`
              : "Sorry, something went wrong. Please try again later.",
            "error"
          );
        } finally {
          button.disabled = false;
        }
      } else if (SITE.email) {
        const subject = `Portfolio enquiry from ${data.get("name")}`;
        const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
        location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        say("Your email app should now open with your message ready to send.", "ok");
      } else {
        say("The contact form isn't connected yet. See js/config.js.", "error");
      }
    });
  }

  /* ---------- go ---------- */

  if (page === "projects") renderWork();
  else if (page === "about") renderAbout();
  else if (page === "project") renderProject();
  else if (page === "contact") renderContact();
})();
